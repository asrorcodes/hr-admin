import { create } from "zustand";
import type { User } from "../types/adminTypes";

interface UsersState {
  users: User[];
  addUser: (user: User) => void;
  updateUser: (id: number, data: Partial<User>) => void;
}

export const useUsers = create<UsersState>((set) => ({
  users: [
    { id: 1, name: "Alice Smith", phone: "+998 93 345 67 89", role: "Administrator", position: "Admin", status: "Active", testScore: 95, hired: "December 2022" },
    { id: 1, name: "Alice Smith",phone: "+998 93 345 67 89", role: "Administrator", position: "Admin", status: "Active", testScore: 95, hired: "December 2022" },
    { id: 1, name: "Alice Smith",phone: "+998 93 345 67 89",    role: "Administrator", position: "Admin", status: "Active", testScore: 95, hired: "December 2022" },
    { id: 1, name: "Alice Smith",phone: "+998 93 345 67 89" , role: "Administrator", position: "Admin", status: "Active", testScore: 95, hired: "December 2022" },
    { id: 1, name: "Alice Smith", phone: "+998 93 345 67 89", role: "Administrator", position: "Admin", status: "Active", testScore: 95, hired: "December 2022" },
    { id: 2, name: "Bob Johnson",phone: "+998 93 345 67 89", role: "Manager", position: "Team Lead", status: "Active", testScore: 88, hired: "December 2022" },
    { id: 2, name: "Bob Johnson",phone: "+998 93 345 67 89", role: "Manager", position: "Team Lead", status: "Active", testScore: 88, hired: "December 2022" },
    { id: 2, name: "Bob Johnson",phone: "+998 93 345 67 89", role: "Manager", position: "Team Lead", status: "Active", testScore: 88, hired: "December 2022" },
    { id: 3, name: "Charlie Brown",phone: "+998 93 345 67 89", role: "Staff", position: "Developer", status: "Inactive", testScore: 75, hired: "December 2022" },
    { id: 3, name: "Charlie Brown",phone: "+998 93 345 67 89", role: "Staff", position: "Developer", status: "Inactive", testScore: 75, hired: "December 2022" },
  ],
  addUser: (user) => set((state) => ({ users: [...state.users, user] })),
  updateUser: (id, data) =>
    set((state) => ({ users: state.users.map((u) => (u.id === id ? { ...u, ...data } : u)) })),
}));
