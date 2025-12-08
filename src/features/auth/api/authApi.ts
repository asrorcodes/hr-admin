import { axiosInstance } from "../../../lib/axios";
import type { LoginDto, LoginResponse } from "../types/auth.types";


export const loginApi = async (data: LoginDto): Promise<LoginResponse> => {
  const res = await axiosInstance.post("/auth/login", data);
  return res.data;
};
