import { axiosInstance } from "./api";

export const keycloakApi = {
  getRoles: async (): Promise<string[]> => {
    const response = await axiosInstance.get<string[]>("/keycloak/roles");
    return response.data;
  },

  getPermissions: async (): Promise<string[]> => {
    const response = await axiosInstance.get<string[]>("/keycloak/permissions");
    return response.data;
  },
};
