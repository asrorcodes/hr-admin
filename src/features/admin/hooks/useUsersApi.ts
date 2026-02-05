import { useState } from "react";
import { usersApi } from "../../../service/usersApi";
import { getErrorMessage } from "../../../utils/errorHandler";
import type { UserResponse, CreateUserRequest } from "../../../types/user.types";
import type { User } from "../../../types/user.types";

const mapApiUserToUser = (apiUser: UserResponse): User => {
  return {
    id: apiUser.userId,
    name: apiUser.fullName || `${apiUser.firstName || ""} ${apiUser.lastName || ""}`.trim(),
    phone: apiUser.phoneNumber,
    role: apiUser.roles?.[0] || "Employee",
    position: apiUser.position,
    status: apiUser.status === "ACTIVE" ? "Active" : apiUser.status === "PENDING" ? "Pending" : "Fired",
    testStatus: "Unassigned",
    testScore: null,
    hired: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    firstName: apiUser.firstName,
    lastName: apiUser.lastName,
    fullName: apiUser.fullName,
    permissions: apiUser.permissions,
    roles: apiUser.roles,
  };
};

export const useUsersApi = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);

  const fetchUsers = async (page: number = 0, size: number = 10) => {
    setLoading(true);
    setError(null);
    try {
      const response = await usersApi.getUsers(page, size);
      const mappedUsers = response.list.map(mapApiUserToUser);
      setUsers(mappedUsers);
      setTotalPages(response.totalPages);
      setTotalElements(response.totalElements);
      setCurrentPage(response.page);
    } catch (err: any) {
      setError(getErrorMessage(err, "Failed to fetch users"));
    } finally {
      setLoading(false);
    }
  };

  const createUser = async (data: CreateUserRequest): Promise<UserResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await usersApi.createUser(data);
      await fetchUsers(currentPage, 10); // Refresh the list
      return response;
    } catch (err: any) {
      setError(getErrorMessage(err, "Failed to create user"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    users,
    loading,
    error,
    totalPages,
    totalElements,
    currentPage,
    fetchUsers,
    createUser,
  };
};
