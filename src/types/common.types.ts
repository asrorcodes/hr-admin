// Common types used across the application
export interface SidebarItem {
  title: string;
  link: string;
  id?: string;
}

export type SortField = "name" | "testScore" | "hired" | null;
export type SortDirection = "asc" | "desc";
