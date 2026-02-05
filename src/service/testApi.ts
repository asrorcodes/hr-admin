import { axiosInstance } from "./api";
import type {
  CreateTestRequest,
  CreateTestResponse,
} from "../types/test.types";

export const testApi = {
  createTest: async (data: CreateTestRequest): Promise<CreateTestResponse> => {
    const response = await axiosInstance.post<CreateTestResponse>(
      "/test",
      data
    );
    return response.data;
  },

  deleteTest: async (testId: string): Promise<void> => {
    await axiosInstance.delete(`/test/${testId}`);
  },
};
