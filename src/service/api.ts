import axios, { AxiosError } from "axios";
import { authApi } from "../features/auth/api/authApi";
import { useAuthStore } from "../features/auth/hooks/useAuthStore";

export const API_BASE_URL = "http://13.63.2.212:9090/api";

// Create axios instance
export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    accept: "*/*",
  },
});

// Flag to prevent multiple refresh calls
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (error?: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Get token from localStorage
const getTokenData = () => {
  const tokenData = localStorage.getItem("token");
  if (tokenData) {
    try {
      return JSON.parse(tokenData);
    } catch {
      return null;
    }
  }
  return null;
};

// Check if token is expired
const isTokenExpired = (expiresIn: string | number): boolean => {
  if (!expiresIn) return true;
  
  // expires_in is in seconds, convert to milliseconds
  const expiresInMs = typeof expiresIn === "string" ? parseInt(expiresIn) * 1000 : expiresIn * 1000;
  
  // Get token creation time from localStorage (we'll store it when token is saved)
  const tokenData = getTokenData();
  if (!tokenData || !tokenData.tokenCreatedAt) return true;
  
  const tokenCreatedAt = tokenData.tokenCreatedAt;
  const now = Date.now();
  const expirationTime = tokenCreatedAt + expiresInMs;
  
  // Consider token expired if it expires in less than 1 minute
  return now >= expirationTime - 60000;
};

// Request interceptor - add token to requests
axiosInstance.interceptors.request.use(
  async (config) => {
    const tokenData = getTokenData();
    
    if (tokenData?.access_token) {
      // Check if token is expired and refresh if needed
      if (isTokenExpired(tokenData.expires_in)) {
        const refreshToken = tokenData.refresh_token;
        
        if (refreshToken && !isRefreshing) {
          isRefreshing = true;
          
          try {
            const response = await authApi.refreshToken(refreshToken);
            
            // Update tokens in localStorage
            const updatedTokenData = {
              access_token: response.access_token,
              refresh_token: response.refresh_token,
              expires_in: response.expires_in,
              refresh_expires_in: response.refresh_expires_in,
              tokenCreatedAt: Date.now(),
            };
            localStorage.setItem("token", JSON.stringify(updatedTokenData));
            
            // Update zustand store
            const { setToken } = useAuthStore.getState();
            setToken(response.access_token, response.refresh_token);
            
            // Update the request config with new token
            if (config.headers) {
              config.headers.Authorization = `Bearer ${response.access_token}`;
            }
            
            processQueue(null, response.access_token);
            isRefreshing = false;
            
            return config;
          } catch (error) {
            processQueue(error, null);
            isRefreshing = false;
            
            // If refresh fails, logout user
            const { logout } = useAuthStore.getState();
            logout();
            
            // Redirect to login if not already there
            if (window.location.pathname !== "/login") {
              window.location.href = "/login";
            }
            
            return Promise.reject(error);
          }
        } else if (isRefreshing) {
          // If refresh is in progress, wait for it
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          }).then((token) => {
            if (config.headers) {
              config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
          }).catch((err) => {
            return Promise.reject(err);
          });
        }
      }
      
      // Add token to request
      if (config.headers) {
        config.headers.Authorization = `Bearer ${tokenData.access_token}`;
      }
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle 401 errors
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as any;
    
    // If error is 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      const tokenData = getTokenData();
      const refreshToken = tokenData?.refresh_token;
      
      if (refreshToken && !isRefreshing) {
        isRefreshing = true;
        
        try {
          const response = await authApi.refreshToken(refreshToken);
          
          // Update tokens in localStorage
          const updatedTokenData = {
            access_token: response.access_token,
            refresh_token: response.refresh_token,
            expires_in: response.expires_in,
            refresh_expires_in: response.refresh_expires_in,
            tokenCreatedAt: Date.now(),
          };
          localStorage.setItem("token", JSON.stringify(updatedTokenData));
          
          // Update zustand store
          const { setToken } = useAuthStore.getState();
          setToken(response.access_token, response.refresh_token);
          
          // Update the original request with new token
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${response.access_token}`;
          }
          
          processQueue(null, response.access_token);
          isRefreshing = false;
          
          // Retry the original request
          return axiosInstance(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError, null);
          isRefreshing = false;
          
          // If refresh fails, logout user
          const { logout } = useAuthStore.getState();
          logout();
          
          // Redirect to login if not already there
          if (window.location.pathname !== "/login") {
            window.location.href = "/login";
          }
          
          return Promise.reject(refreshError);
        }
      } else if (isRefreshing) {
        // If refresh is in progress, wait for it
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${token}`;
          }
          return axiosInstance(originalRequest);
        }).catch((err) => {
          return Promise.reject(err);
        });
      } else {
        // No refresh token available, logout
        const { logout } = useAuthStore.getState();
        logout();
        
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
      }
    }
    
    return Promise.reject(error);
  }
);
