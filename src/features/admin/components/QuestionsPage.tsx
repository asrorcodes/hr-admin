import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import { GoTrash, GoPencil } from "react-icons/go";
import { useFormApi } from "../hooks/useFormApi";

export const QuestionsPage = () => {
  const { formId } = useParams<{ formId: string }>();
  const navigate = useNavigate();
  const { getFormById, currentForm, loading, error, updateForm, deleteForm, deleteTest } = useFormApi();
  const [isEditing, setIsEditing] = useState(false);
  const [formName, setFormName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (formId) {
      getFormById(formId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formId]);

  useEffect(() => {
    if (currentForm) {
      setFormName(currentForm.name);
    }
  }, [currentForm]);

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

  const handleEdit = () => {
    setIsEditing(true);
    setFormName(currentForm.name);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormName(currentForm.name);
  };

  const handleSave = async () => {
    if (!formId || !formName.trim()) {
      return;
    }

    setIsSaving(true);
    try {
      const result = await updateForm({
        formId: formId,
        name: formName.trim(),
        timeToSolve: currentForm.timeToSolve || 0,
        questionQuantity: currentForm.questionQuantity || 0,
        minimumPassingScore: currentForm.minimumPassingScore || 0,
      });

      if (result) {
        setIsEditing(false);
      }
    } catch (err) {
      console.error("Failed to update form:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!formId) {
      return;
    }

    if (window.confirm("Are you sure you want to delete this form? This action cannot be undone.")) {
      const success = await deleteForm(formId);
      if (success) {
        navigate("/dashboard");
      }
    }
  };

  const handleDeleteTest = async (testId: string | null) => {
    if (!testId || !formId) {
      return;
    }

    if (window.confirm("Are you sure you want to delete this question? This action cannot be undone.")) {
      const success = await deleteTest(testId, formId);
      if (success && formId) {
        // Refresh form data to update the questions list
        await getFormById(formId);
      }
    }
  };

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
            {isEditing ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="text-2xl font-bold text-gray-900 border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
                <button
                  onClick={handleSave}
                  disabled={isSaving || !formName.trim()}
                  className={`px-4 py-1 rounded-md text-sm font-medium ${
                    isSaving || !formName.trim()
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                  }`}
                >
                  {isSaving ? "Saving..." : "Save"}
                </button>
                <button
                  onClick={handleCancel}
                  disabled={isSaving}
                  className="px-4 py-1 rounded-md text-sm font-medium bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <h1 className="text-2xl font-bold text-gray-900">{currentForm.name}</h1>
            )}
            <p className="text-sm text-gray-500 mt-1">
              {currentForm.tests?.length || 0} {currentForm.tests?.length === 1 ? 'question' : 'questions'}
            </p>
          </div>
        </div>
        {!isEditing && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleEdit}
              className="p-2 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
              title="Edit form name"
            >
              <GoPencil size={20} className="text-gray-700" />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
              title="Delete form"
            >
              <GoTrash size={20} className="text-red-500" />
            </button>
          </div>
        )}
      </div>

      {/* Questions List */}
      {currentForm.tests && currentForm.tests.length > 0 ? (
        <div className="space-y-4">
          {currentForm.tests.map((test, index) => (
            <div
              key={test.testId || test.question?.id || `test-${index}`}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
            >
              {/* Question Header */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Question {index + 1} 
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 text-xs rounded ${
                      test.testStatus === "DRAFT" 
                        ? "bg-yellow-100 text-yellow-800" 
                        : "bg-green-100 text-green-800"
                    }`}>
                      {test.testStatus}
                    </span>
                    {test.testId && (
                      <button
                        onClick={() => handleDeleteTest(test.testId)}
                        className="p-1.5 hover:bg-red-50 rounded transition-colors cursor-pointer"
                        title="Delete question"
                      >
                        <GoTrash size={16} className="text-red-500" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-base text-gray-800 font-medium">
                  {test.question?.questionText || "Untitled question"}
                </p>
                {test.question?.details && (
                  <p className="text-sm text-gray-600 mt-2">
                    {test.question.details}
                  </p>
                )}
              </div>

              {/* Variants */}
              {test.variants && test.variants.length > 0 && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-semibold text-gray-700">Answer Options:</h4>
                  </div>
                  <div className="space-y-2">
                    {test.variants.map((variant, variantIndex) => (
                      <div
                        key={variant.id || `variant-${variantIndex}`}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-sm font-medium text-gray-700">
                          {variantIndex + 1}
                        </div>
                        <p className="text-sm text-gray-800 flex-1">
                          {variant.variantText}
                        </p>
                        <button
                        onClick={() => handleDeleteTest(test.testId)}
                        className="p-1.5 hover:bg-red-50 rounded transition-colors cursor-pointer"
                        title="Delete question"
                      >
                        <GoTrash size={16} className="text-red-500" />
                      </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-500">No questions found for this form.</p>
        </div>
      )}
    </div>
  );
};
