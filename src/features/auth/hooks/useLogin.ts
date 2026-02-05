import { useState } from "react";
import { authApi } from "../api/authApi";
import type { LoginDto, LoginResponse } from "../types/auth.types";
import { useAuthStore } from "./useAuthStore";

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setToken } = useAuthStore();

  const login = async (data: LoginDto): Promise<LoginResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await authApi.login(data);
      setToken(response.access_token, response.refresh_token);
      
      // Save tokens to localStorage with "token" key
      localStorage.setItem("token", JSON.stringify({
        access_token: response.access_token,
        refresh_token: response.refresh_token,
        expires_in: response.expires_in,
        refresh_expires_in: response.refresh_expires_in,
        tokenCreatedAt: Date.now(), // Store creation time for expiration check
      }));
      
      return response;
    } catch (err: any) {
      const errorMessage = err?.response?.data?.message || err?.message || "Login failed. Please try again.";
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};
