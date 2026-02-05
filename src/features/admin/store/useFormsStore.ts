import { create } from "zustand";
import type { Form } from "../../../types/form.types";

interface FormsState {
  forms: Form[];
  setForms: (forms: Form[] | ((prev: Form[]) => Form[])) => void;
}

export const useFormsStore = create<FormsState>((set) => ({
  forms: [],
  setForms: (forms) =>
    set((state) => ({
      forms: typeof forms === "function" ? forms(state.forms) : forms,
    })),
}));
