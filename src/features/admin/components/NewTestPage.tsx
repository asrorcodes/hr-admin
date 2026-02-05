import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoPlus, GoTrash } from "react-icons/go";
import { MdOutlinePublish } from "react-icons/md";
import { RiShareBoxLine } from "react-icons/ri";
import { IoArrowBack } from "react-icons/io5";
import { CreateTest } from "./CreateTest";
import { useFormApi } from "../hooks/useFormApi";


export const NewTestPage = () => {
  const navigate = useNavigate();
  const { createForm, createTest, getFormById, deleteTest, getAllForms, loading, formId, currentForm } = useFormApi();
  const [testName, setTestName] = useState<string>("");
  const [open, setOpen] = useState<boolean>(false);
  const [newQuestions , setNewQuestions] = useState<string>();
  const [resetFormKey, setResetFormKey] = useState<number>(0);

  useEffect(() => {
    if (formId) {
      getFormById(formId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formId]);

  useEffect(() => {
    // Refresh form data after creating a test
    if (formId && resetFormKey > 0) {
      getFormById(formId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetFormKey]);

  


  const handleCreateForm = async () => {
    if (!testName.trim()) {
      alert("Please enter a test name");
      return;
    }

    const response = await createForm(testName.trim());
    if (response) {
      // Refresh global forms list so Sidebar sees the new test
      await getAllForms(true);
      setOpen(true);
    }
  };

  const handleCreateTest = async (questionText: string, questionDetails: string, answers: string[], correctIndex: number): Promise<boolean> => {
    if (!formId) {
      alert("Form not created yet");
      return false;
    }

    const variantRequests = answers.map((answer, index) => ({
      variantText: answer,
      correct: index === correctIndex,
    }));

    const result = await createTest({
      formId,
      questionRequest: {
        questionText,
        details: questionDetails || "",
      },
      variantRequests,
    });

    if (result) {
      // Reset question form or show success
      // Trigger form reset by changing key
      setResetFormKey((prev) => prev + 1);
      // Refresh form data to get updated tests count
      if (formId) {
        getFormById(formId);
      }
      return true;
    }
    return false;
  };

  const handleAddQuestion = () => {
    if (!formId) {
      alert("Form not created yet");
      return;
    }
    // Reset form for new question
    setResetFormKey((prev) => prev + 1);
    setNewQuestions(undefined);
    // Ensure CreateTest panel is open
    if (!open) {
      setOpen(true);
    }
  };

  const handleDeleteTest = async (testId: string | null) => {
    if (!testId || !formId) {
      alert("Cannot delete test");
      return;
    }

    if (window.confirm("Are you sure you want to delete this question?")) {
      const success = await deleteTest(testId, formId);
      // Force refresh form data to update the UI
      if (success && formId) {
        // Refresh immediately after delete
        await getFormById(formId);
      }
    }
  };

  return (
    <div
      className={`flex w-full flex-wrap flex-col sm:flex-nowrap items-center p-6 `}
    >
      <div className="flex w-full items-center justify-between mb-4">
        <div className="flex items-center gap-3 flex-1">
          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
            title="Go back"
          >
            <IoArrowBack size={24} className="text-gray-700" />
          </button>
          <input
            className="h-full outline-none text-2xl placeholder:font-bold text-black bg-white placeholder-gray-400 flex-1"
            placeholder="New test title"
            type="text"
            value={testName}
            onChange={(e) => setTestName(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 flex items-center gap-2 cursor-pointer bg-blue-500 text-white rounded-md hover:bg-blue-600">
            Share <RiShareBoxLine />
          </button>
          <button className="px-3 py-1 flex items-center gap-2 bg-red-500 text-white cursor-pointer rounded-md hover:bg-red-600">
            Publish <MdOutlinePublish />
          </button>
        </div>
      </div>

      {/* Panel */}
      <div className="w-full h-full flex flex-col transition-transform bg-white">
        {/* Questions Section */}
        <div className="flex h-full overflow-hidden">
          <div className="flex-1 h-full w-[30%] border-r border-gray-200 overflow-y-auto">
            <div className="mb-6">
              <div className="flex items-center justify-between py-4.5 border-b border-gray-300">
                <h3 className="text-lg font-bold text-gray-900">
                      Questions
                    </h3>
                {currentForm && currentForm.tests && (
                  <span className="text-sm text-gray-500">
                    {currentForm.tests.length} {currentForm.tests.length === 1 ? 'question' : 'questions'}
                  </span>
                )}
              </div>

              {/* Created Questions List */}
              {currentForm && currentForm.tests && currentForm.tests.length > 0 && (
                <div className="mt-4 space-y-2">
                  {currentForm.tests.map((test, index) => (
                    <div key={test.testId || test.question?.id || `test-${index}`} className="bg-gray-100 flex p-4 flex-col rounded-lg relative group">
                      <h3 className="text-[20px] text-gray-900 font-medium pr-8">
                        {test.question?.questionText || "Untitled question"} 
                      </h3>
                      <p className="text-gray-500 text-sm mt-1">Multiple choice</p>
                      {test.testId && (
                        <button
                          onClick={() => handleDeleteTest(test.testId)}
                          className="absolute top-2 right-2 p-1.5 text-red-500  rounded"
                          title="Delete question"
                        >
                          <GoTrash size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* New Question being created */}
              {
                newQuestions && (
                  <div className="bg-gray-100 flex p-4 flex-col rounded-lg mt-4">
                    <h3 className="text-[20px] text-gray-900 font-medium">{newQuestions}</h3>
                    <p className="text-gray-500 text-sm mt-1">Multiple choice</p>
                  </div>
                      )
                    }

                    {open ? (
                <button 
                  onClick={handleAddQuestion}
                  className="flex py-1 rounded-[9px] mt-5 items-center justify-center bg-gray-200 text-black w-[95%] hover:bg-gray-300 transition-colors cursor-pointer"
                >
                        <GoPlus className="text-2xl" />
                        Add question
                      </button>
                    ) : (
                      <button
                  onClick={handleCreateForm}
                  disabled={loading || !testName.trim()}
                  className={`mt-4 flex m-auto items-center justify-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    loading || !testName.trim()
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-gray-200 text-black hover:bg-gray-300 cursor-pointer"
                  }`}
                      >
                        <GoPlus className="text-2xl" />
                  {loading ? "Creating..." : "Create New Test"}
                      </button>
                )}
              </div>
          </div>

          <CreateTest 
            key={resetFormKey}
            setNewQuestions={setNewQuestions} 
            setOpen={setOpen} 
            open={open}
            onCreateTest={handleCreateTest}
          />
        </div>
      </div>
    </div>
  );
};
