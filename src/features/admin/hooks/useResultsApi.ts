import { useState, useEffect } from "react";
import { formApi } from "../../../service/formApi";
import { getErrorMessage } from "../../../utils/errorHandler";
import type {
  AnswersGeneralResponse,
  AnswersByUserResponse,
  DateFilter,
} from "../../../types/results.types";

export const useResultsApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AnswersGeneralResponse | null>(null);
  const [userAnswersData, setUserAnswersData] =
    useState<AnswersByUserResponse | null>(null);
  const [userAnswersLoading, setUserAnswersLoading] = useState(false);
  const [userAnswersError, setUserAnswersError] = useState<string | null>(null);
  const [dateFilter, setDateFilter] = useState<DateFilter>("HALF_YEAR");

  const fetchResults = async (filter: DateFilter) => {
    setLoading(true);
    setError(null);

    try {
      // getAnswersGeneral gets formId from localStorage internally
      const response = await formApi.getAnswersGeneral(filter);
      setData(response);
      return response;
    } catch (err: any) {
      setError(getErrorMessage(err, "Failed to fetch results"));
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchUserAnswers = async () => {
    setUserAnswersLoading(true);
    setUserAnswersError(null);

    try {
      // getAnswersByUser doesn't need formId - only page and size
      const response = await formApi.getAnswersByUser(0, 200);
      setUserAnswersData(response);
      return response;
    } catch (err: any) {
      setUserAnswersError(
        getErrorMessage(err, "Failed to fetch user answers")
      );
      return null;
    } finally {
      setUserAnswersLoading(false);
    }
  };

  useEffect(() => {
    fetchUserAnswers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchResults(dateFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateFilter]);

  return {
    data,
    loading,
    error,
    userAnswersData,
    userAnswersLoading,
    userAnswersError,
    dateFilter,
    setDateFilter,
    refetch: () => fetchResults(dateFilter),
    refetchUserAnswers: () => fetchUserAnswers(),
  };
};
