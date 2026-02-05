import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import { useFormApi } from "../hooks/useFormApi";

export const ResultsPage = () => {
  const { formId } = useParams<{ formId: string }>();
  const navigate = useNavigate();
  const { getFormById, currentForm, loading, error } = useFormApi();

  useEffect(() => {
    if (formId) {
      getFormById(formId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  if (!currentForm) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Form not found</p>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3 flex-1">
          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
            title="Go back"
          >
            <IoArrowBack size={24} className="text-gray-700" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{currentForm.name} - Results</h1>
            <p className="text-sm text-gray-500 mt-1">
              View test results and statistics
            </p>
          </div>
        </div>
      </div>

      {/* Results Content */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <p className="text-gray-500 text-lg mb-2">Results Page</p>
            <p className="text-gray-400 text-sm">This section will display test results and statistics</p>
          </div>
        </div>
      </div>
    </div>
  );
};
