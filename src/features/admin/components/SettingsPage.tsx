import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import { useFormApi } from "../hooks/useFormApi";

export const SettingsPage = () => {
  const { formId } = useParams<{ formId: string }>();
  const navigate = useNavigate();
  const { getFormById, currentForm, loading, error, updateForm } = useFormApi();
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    timeToSolve: 0,
    questionQuantity: 0,
    minimumPassingScore: 0,
  });

  useEffect(() => {
    if (formId) {
      getFormById(formId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formId]);

  useEffect(() => {
    if (currentForm) {
      setFormData({
        name: currentForm.name || "",
        timeToSolve: currentForm.timeToSolve || 0,
        questionQuantity: currentForm.questionQuantity || 0,
        minimumPassingScore: currentForm.minimumPassingScore || 0,
      });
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

  const handleSave = async () => {
    if (!formId) return;

    setIsSaving(true);
    try {
      await updateForm({
        formId,
        name: formData.name,
        timeToSolve: formData.timeToSolve,
        questionQuantity: formData.questionQuantity,
        minimumPassingScore: formData.minimumPassingScore,
      });
    } catch (err) {
      console.error("Failed to update form:", err);
    } finally {
      setIsSaving(false);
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
            <h1 className="text-2xl font-bold text-gray-900">{currentForm.name} - Settings</h1>
            <p className="text-sm text-gray-500 mt-1">
              Configure test settings and parameters
            </p>
          </div>
        </div>
      </div>

      {/* Settings Content */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div className="space-y-6">
          {/* Form Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Test Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter test name"
            />
          </div>

          {/* Time to Solve */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time to Solve (minutes)
            </label>
            <input
              type="number"
              value={formData.timeToSolve}
              onChange={(e) => setFormData({ ...formData, timeToSolve: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter time in minutes"
              min="0"
            />
          </div>

          {/* Question Quantity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Question Quantity
            </label>
            <input
              type="number"
              value={formData.questionQuantity}
              onChange={(e) => setFormData({ ...formData, questionQuantity: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter number of questions"
              min="0"
            />
          </div>

          {/* Minimum Passing Score */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Passing Score
            </label>
            <input
              type="number"
              value={formData.minimumPassingScore}
              onChange={(e) => setFormData({ ...formData, minimumPassingScore: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter minimum passing score"
              min="0"
            />
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={handleSave}
              disabled={isSaving || !formData.name.trim()}
              className={`px-6 py-2 rounded-md text-sm font-medium ${
                isSaving || !formData.name.trim()
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              {isSaving ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
