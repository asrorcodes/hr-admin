import { useState } from "react";
import { formApi } from "../../../service/formApi";
import { testApi } from "../../../service/testApi";
import { getErrorMessage } from "../../../utils/errorHandler";
import { useFormsStore } from "../store/useFormsStore";
import type {
  CreateFormResponse,
  Form,
  UpdateFormRequest,
} from "../../../types/form.types";
import type { CreateTestRequest } from "../../../types/test.types";

// Simple module-level cache so forms are fetched from server
// only when needed (first load or explicit refresh).
let cachedForms: Form[] | null = null;

export const useFormApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formId, setFormId] = useState<string | null>(null);
  const { forms, setForms } = useFormsStore();
  const [currentForm, setCurrentForm] = useState<Form | null>(null);

  const createForm = async (name: string): Promise<CreateFormResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await formApi.createForm(name);
      setFormId(response.id);
      return response;
    } catch (err: any) {
      setError(getErrorMessage(err, "Failed to create form"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  const createTest = async (data: CreateTestRequest) => {
    setLoading(true);
    setError(null);

    try {
      const response = await testApi.createTest(data);
      return response;
    } catch (err: any) {
      setError(getErrorMessage(err, "Failed to create test"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getAllForms = async (forceRefresh: boolean = false): Promise<Form[] | null> => {
    // If we already have cached forms and no forced refresh requested,
    // reuse them instead of hitting the API again.
    if (!forceRefresh && cachedForms) {
      setForms(cachedForms);
      return cachedForms;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await formApi.getAllForms();
      cachedForms = response;
      setForms(response);
      return response;
    } catch (err: any) {
      setError(getErrorMessage(err, "Failed to fetch forms"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getFormById = async (id: string): Promise<Form | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await formApi.getFormById(id);
      setCurrentForm(response);
      return response;
    } catch (err: any) {
      setError(getErrorMessage(err, "Failed to fetch form"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteForm = async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      await formApi.deleteForm(id);
      // Remove from global forms list (Sidebar re-renders)
      setForms((prev) => prev.filter((form) => form.id !== id));
      if (cachedForms) {
        cachedForms = cachedForms.filter((f) => f.id !== id);
      }
      // If current form is deleted, clear it
      if (currentForm?.id === id) {
        setCurrentForm(null);
        setFormId(null);
      }
      return true;
    } catch (err: any) {
      setError(getErrorMessage(err, "Failed to delete form"));
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateForm = async (data: UpdateFormRequest): Promise<Form | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await formApi.updateForm(data);
      // Update current form if it's the one being updated
      if (currentForm?.id === data.formId) {
        setCurrentForm(response);
      }
      // Update global forms list so Sidebar re-renders with new name/settings
      setForms((prev) =>
        prev.map((form) => (form.id === data.formId ? response : form))
      );
      if (cachedForms) {
        cachedForms = cachedForms.map((f) =>
          f.id === data.formId ? response : f
        );
      }
      return response;
    } catch (err: any) {
      setError(getErrorMessage(err, "Failed to update form"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  const deleteTest = async (testId: string, formId: string): Promise<boolean> => {
    setLoading(true);
    setError(null);

    try {
      await testApi.deleteTest(testId);
      // Immediately update currentForm state by removing the deleted test
      if (currentForm && currentForm.tests) {
        setCurrentForm({
          ...currentForm,
          tests: currentForm.tests.filter((test) => test.testId !== testId),
        });
      }
      // Refresh form data to get updated tests list from server
      if (formId) {
        await getFormById(formId);
      }
      return true;
    } catch (err: any) {
      setError(getErrorMessage(err, "Failed to delete test"));
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    createForm,
    createTest,
    getAllForms,
    getFormById,
    deleteForm,
    updateForm,
    deleteTest,
    loading,
    error,
    formId,
    forms,
    currentForm,
  };
};
