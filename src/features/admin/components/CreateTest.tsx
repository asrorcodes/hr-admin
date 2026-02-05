import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { GoTrash } from "react-icons/go";

type Variant = { id: number; text: string; correct: boolean };

interface CreateTestProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  setNewQuestions: (question: string | undefined) => void;
  onCreateTest?: (questionText: string, questionDetails: string, answers: string[], correctIndex: number) => Promise<boolean>;
}

export const CreateTest = ({ open, setOpen, setNewQuestions, onCreateTest }: CreateTestProps) => {
  const [variants, setVariants] = useState<Variant[]>([]);
  const [question, setQuestion] = useState("");
  const [details, setDetails] = useState("");
  const [saving, setSaving] = useState(false);

  function createquestion(e: { target: { value: string } }) {
    setQuestion(e.target.value);
    setNewQuestions(e.target.value);
  }

  const addVariant = () => {
    setVariants((prev) => [...prev, { id: Date.now(), text: "", correct: false }]);
  };

  const deleteVariant = (id: number) => {
    setVariants((prev) => prev.filter((v) => v.id !== id));
  };

  const toggleCorrect = (id: number) => {
    setVariants((prev) => prev.map((v) => ({ ...v, correct: v.id === id })));
  };


  const handleSave = async () => {
    if (!question.trim()) {
      alert("Please enter a question");
      return;
    }

    if (variants.length < 2) {
      alert("Please add at least 2 variants");
      return;
    }

    const correctVariant = variants.find((v) => v.correct);
    if (!correctVariant) {
      alert("Please select a correct answer");
      return;
    }

    const correctIndex = variants.findIndex((v) => v.correct);
    const answers = variants.map((v) => v.text.trim()).filter((text) => text);

    if (answers.length < 2) {
      alert("Please fill in at least 2 variants");
      return;
    }

    setSaving(true);
    try {
      if (onCreateTest) {
        const success = await onCreateTest(question.trim(), details.trim(), answers, correctIndex);
        if (success) {
          // Reset all form fields completely
          setVariants([]);
          setQuestion("");
          setDetails("");
          setNewQuestions(undefined);
        }
      }
    } catch (error) {
      console.error("Error creating test:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className={`w-[70%] h-full border-l bg-white border-gray-200 transition-transform duration-300 flex flex-col ${
        open ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"
      }`}
    >
      {/* HEADER */}
      <div className="flex justify-between items-center px-6 py-3 border-b border-gray-200 shrink-0">
        <h2 className="text-xl font-semibold text-black">Multiple Choice</h2>

        <div className="flex items-center gap-3">
          <IoMdClose
            size={26}
            onClick={() => setOpen(false)}
            className="cursor-pointer text-gray-600 hover:text-black"
          />
        </div>
      </div>

      {/* MAIN CONTENT - Scrollable */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="px-6 py-3">
        {/* QUESTION */}
        <div className="mb-2">
          <label className="font-semibold text-gray-700">Question</label>
          <input
            type="text"
            value={question}
            onChange={(e) => createquestion(e)}
            placeholder="Write question..."
            className="w-full mt-1 p-2 border border-gray-200 rounded-lg outline-none bg-white text-black placeholder-gray-500"
          />
        </div>

        {/* DETAILS */}
        <div className="mb-5">
          <label className="font-semibold text-gray-700">Details</label>
          <input
            type="text"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Write additional details..."
            className="w-full mt-1 p-2 border border-gray-200 rounded-lg outline-none bg-white text-black placeholder-gray-500"
          />
        </div>

        {/* VARIANTS HEADER */}
        <div className="flex justify-between items-center border-t border-gray-200 py-3">
          <div>
            <h3 className="font-semibold text-gray-800">Variants</h3>
            <p className="text-sm text-gray-500">
              Write all answer options and choose the correct one.
            </p>
          </div>

          {variants.length === 0 && (
            <button className="px-3 py-1 rounded-lg text-sm bg-gray-200 text-black hover:bg-gray-300" onClick={addVariant}>
              + Add Variant
            </button>
          )}
        </div>

        {/* VARIANT LIST */}
        <div className="flex flex-col gap-2">
          {variants.map((v) => (
            <div key={v.id} className="flex items-center gap-3 p-2 rounded-lg transition-all bg-white">
              <input type="radio" checked={v.correct} onChange={() => toggleCorrect(v.id)} className="cursor-pointer w-5 h-5" />

              <input
                type="text"
                value={v.text}
                onChange={(e) =>
                  setVariants((prev) =>
                    prev.map((p) => (p.id === v.id ? { ...p, text: e.target.value } : p))
                  )
                }
                placeholder="Write variant..."
                className="flex-1 p-2 border border-gray-200 rounded-lg outline-none bg-white text-black placeholder-gray-500"
              />

              <button className="text-red-500 cursor-pointer hover:text-red-700" onClick={() => deleteVariant(v.id)}>
                <GoTrash size={20} />
              </button>
            </div>
          ))}
        </div>

        {/* ADD VARIANT BUTTON */}
        {variants.length > 0 && (
          <button className="px-3 py-1 mt-2 text-sm text-gray-600 hover:text-black" onClick={addVariant}>
            + Add Variant
          </button>
        )}

        {/* SAVE BUTTON */}
        {variants.length > 0 && question.trim() && (
          <div className="mt-6 pt-4 border-t border-gray-200 pb-4">
            <button
              onClick={handleSave}
              disabled={saving || !question.trim() || variants.length < 2 || !variants.some((v) => v.correct)}
              className={`w-full px-4 py-2 rounded-lg font-medium ${
                saving || !question.trim() || variants.length < 2 || !variants.some((v) => v.correct)
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              {saving ? "Saving..." : "Save Question"}
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
