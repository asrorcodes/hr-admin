export interface SidebarItem {
  title: string;
  link: string;
}
// features/admin/types/adminTypes.ts
export interface User {
  id: number;
  name: string;
  phone: string;
  role: "Administrator" | "Manager" | "Staff" | "HR Admin";
  position: string;
  status: "Active" | "Inactive";
  testScore: number;
  hired: string;
}
