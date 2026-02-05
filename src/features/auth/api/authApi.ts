import axios from "axios";

const API_BASE_URL = "http://13.63.2.212:9090/api";

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  expires_in: string;
  refresh_token: string;
  refresh_expires_in: string;
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface RefreshTokenResponse {
  access_token: string;
  expires_in: string;
  refresh_token: string;
  refresh_expires_in: string;
}

export const authApi = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    // Login endpoint doesn't require token, so we can use axiosInstance
    // but we'll use plain axios to avoid interceptor interference
    const response = await axios.post<LoginResponse>(
      `${API_BASE_URL}/auth`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
          accept: "*/*",
        },
      }
    );
    return response.data;
  },
  refreshToken: async (refreshToken: string): Promise<RefreshTokenResponse> => {
    // Use plain axios for refresh token to avoid circular dependency with interceptor
    const response = await axios.post<RefreshTokenResponse>(
      `${API_BASE_URL}/auth/refresh`,
      { refresh_token: refreshToken },
      {
        headers: {
          "Content-Type": "application/json",
          accept: "*/*",
        },
      }
    );
    return response.data;
  },
};
