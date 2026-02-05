// Results related types
export type DateFilter = "TODAY" | "LAST_WEEK" | "LAST_MONTH" | "HALF_YEAR" | "YEAR";

export interface FilterResponseItem {
  group: string | null;
  passedUsersCount: number;
  failedUsersCount: number;
}

export interface AnswersGeneralResponse {
  formId: string;
  filterResponse: FilterResponseItem[];
}

export interface UserFormAnswer {
  userFormId: string;
  formId: string;
  userId: string;
  fullName: string;
  correctAnswers: number;
  wrongAnswers: number;
  passed: boolean;
  timeSpent: number;
  endDate: string;
}

export interface AnswersByUserResponse {
  list: UserFormAnswer[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}
