import { axiosInstance } from "./api";
import type {
  Form,
  CreateFormResponse,
  UpdateFormRequest,
} from "../types/form.types";
import type {
  AnswersGeneralResponse,
  AnswersByUserResponse,
  DateFilter,
} from "../types/results.types";

// Re-export types for convenience
export type { Form, CreateFormResponse, UpdateFormRequest };

export const formApi = {
  createForm: async (name: string): Promise<CreateFormResponse> => {
    const response = await axiosInstance.post<CreateFormResponse>(
      "/form",
      null,
      {
        params: { name },
      }
    );
    return response.data;
  },

  getAllForms: async (): Promise<Form[]> => {
    const response = await axiosInstance.get<Form[]>(
      "/form/get-all"
    );
    return response.data;
  },

  getFormById: async (formId: string): Promise<Form> => {
    const response = await axiosInstance.get<Form>(
      `/form/${formId}`
    );
    return response.data;
  },

  deleteForm: async (formId: string): Promise<void> => {
    await axiosInstance.delete(
      `/form/${formId}`
    );
  },

  updateForm: async (data: UpdateFormRequest): Promise<Form> => {
    const response = await axiosInstance.put<Form>(
      "/form",
      data
    );
    return response.data;
  },

  getAnswersGeneral: async (
    dateFilter: DateFilter
  ): Promise<AnswersGeneralResponse> => {
    // Get formId from localStorage
    const formId = localStorage.getItem("formId") || "";
    const response = await axiosInstance.get<AnswersGeneralResponse>(
      "/form/answers-general",
      {
        params: { formId, dateFilter },
      }
    );
    return response.data;
  },

  getAnswersByUser: async (
    page: number = 0,
    size: number = 10
  ): Promise<AnswersByUserResponse> => {
    // Get formId from localStorage
    const formId = localStorage.getItem("formId") || "";
    const response = await axiosInstance.get<AnswersByUserResponse>(
      "/form/answers-by-user",
      {
        params: { formId, page, size },
      }
    );
    return response.data;
  },
};
