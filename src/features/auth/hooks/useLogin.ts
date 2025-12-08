import { useMutation } from "@tanstack/react-query";
import { loginApi } from "../api/authApi";
import type { LoginDto, LoginResponse } from "../types/auth.types";

export const useLogin = () => {
  return useMutation<LoginResponse, unknown, LoginDto>({
    mutationFn: loginApi,
  });
};
