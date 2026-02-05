// User related types
export interface User {
  id: string;
  name: string;
  phone: string;
  role: string;
  position: string;
  status: string;
  testStatus?: "Passed" | "Unassigned" | "Failed";
  testScore?: number | null;
  hired?: string;
  firstName?: string | null;
  lastName?: string | null;
  fullName?: string;
  permissions?: string[];
  roles?: string[];
}

export interface UserResponse {
  userId: string;
  firstName: string | null;
  lastName: string | null;
  fullName: string;
  phoneNumber: string;
  status: string;
  position: string;
  permissions: string[];
  roles: string[];
}

export interface UsersListResponse {
  list: UserResponse[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  password: string;
  status: string;
  position: string;
  roles: string[];
  permissions: string[];
}
