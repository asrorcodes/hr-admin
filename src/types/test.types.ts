// Test related types
export interface VariantRequest {
  variantText: string;
  correct: boolean;
}

export interface QuestionRequest {
  questionText: string;
  details: string;
}

export interface CreateTestRequest {
  formId: string;
  questionRequest: QuestionRequest;
  variantRequests: VariantRequest[];
}

export interface CreateTestResponse {
  id: string;
  formId: string;
  question: {
    id: string;
    questionText: string;
    details: string;
  };
  variants: VariantRequest[];
}
