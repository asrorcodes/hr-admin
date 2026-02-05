// Form related types
export interface Variant {
  id: string | null;
  variantText: string;
}

export interface Question {
  id: string | null;
  questionText: string;
  details: string;
}

export interface Test {
  testId: string | null;
  formId: string | null;
  testStatus: string;
  question: Question;
  variants: Variant[];
}

export interface Form {
  id: string;
  name: string;
  timeToSolve: number | null;
  questionQuantity: number | null;
  minimumPassingScore: number | null;
  tests: Test[] | null;
}

export interface CreateFormResponse {
  id: string;
  name: string;
  timeToSolve: number;
  questionQuantity: number;
  minimumPassingScore: number;
  tests: any[];
}

export interface UpdateFormRequest {
  formId: string;
  name: string;
  timeToSolve: number;
  questionQuantity: number;
  minimumPassingScore: number;
}
