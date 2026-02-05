import { axiosInstance } from "./api";
import type {
  UserResponse,
  UsersListResponse,
  CreateUserRequest,
} from "../types/user.types";

export const usersApi = {
  getUsers: async (page: number = 0, size: number = 10): Promise<UsersListResponse> => {
    const response = await axiosInstance.get<UsersListResponse>("/users", {
      params: { page, size },
    });
    return response.data;
  },

  createUser: async (data: CreateUserRequest): Promise<UserResponse> => {
    const response = await axiosInstance.post<UserResponse>("/users", data);
    return response.data;
  },
};
