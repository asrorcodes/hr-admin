import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { MdOutlineChangeCircle } from "react-icons/md";
import { GoTrash } from "react-icons/go";
import { useSpring, animated } from "@react-spring/web";

type Variant = { id: number; text: string; correct: boolean };

export const CreateTest = ({ open, setOpen , setNewQuestions }: { open: boolean; setOpen: any  , setNewQuestions:any}) => {
  const [variants, setVariants] = useState<Variant[]>([]);
  const [question, setQuestion] = useState("");
  const [details, setDetails] = useState("");

  const slideStyles = useSpring({
    from: { x: 400, opacity: 0 },
    to: { x: open ? 0 : 400, opacity: open ? 1 : 0 },
    config: { tension: 200, friction: 24 },
  });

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

  const deleteAllVariants = () => {
    setVariants([]);
    setQuestion("");
    setDetails("");
  };

  return (
    <animated.div
      style={{
        transform: slideStyles.x.to((x) => `translateX(${x}px)`),
        opacity: slideStyles.opacity,
      }}
      className="w-[70%] h-full border-l overflow-y-auto bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700"
    >
      {/* HEADER */}
      <div className="flex justify-between items-center px-6 py-3 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold text-black dark:text-white">Multiple Choice</h2>

        <div className="flex items-center gap-3">
          <button className="flex items-center cursor-pointer gap-2 p-2 rounded-[9px] bg-gray-100 dark:bg-gray-800 text-black dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700">
            <MdOutlineChangeCircle size={20} /> Change Type
          </button>

          <button
            onClick={deleteAllVariants}
            className="flex cursor-pointer items-center gap-1 p-2 rounded-[9px] bg-gray-100 dark:bg-gray-800 text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-600"
          >
            <GoTrash size={20} />
          </button>

          <IoMdClose
            size={26}
            onClick={() => setOpen(false)}
            className="cursor-pointer text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white"
          />
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="px-6 py-3">
        {/* QUESTION */}
        <div className="mb-2">
          <label className="font-semibold text-gray-700 dark:text-white">Question</label>
          <input
            type="text"
            value={question}
            onChange={(e) => createquestion(e)}
            placeholder="Write question..."
            className="w-full mt-1 p-2 border border-gray-200 dark:border-gray-600 rounded-lg outline-none bg-white dark:bg-gray-800 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>

        {/* DETAILS */}
        <div className="mb-5">
          <label className="font-semibold text-gray-700 dark:text-white">Details</label>
          <input
            type="text"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Write additional details..."
            className="w-full mt-1 p-2 border border-gray-200 dark:border-gray-600 rounded-lg outline-none bg-white dark:bg-gray-800 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>

        {/* VARIANTS HEADER */}
        <div className="flex justify-between items-center border-t border-gray-200 dark:border-gray-700 py-3">
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white">Variants</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Write all answer options and choose the correct one.
            </p>
          </div>

          {variants.length === 0 && (
            <button className="px-3 py-1 rounded-lg text-sm bg-gray-200 dark:bg-gray-800 text-black dark:text-white hover:bg-gray-300 dark:hover:bg-gray-700" onClick={addVariant}>
              + Add Variant
            </button>
          )}
        </div>

        {/* VARIANT LIST */}
        <div className="flex flex-col gap-2">
          {variants.map((v) => (
            <div key={v.id} className="flex items-center gap-3 p-2 rounded-lg transition-all bg-white dark:bg-gray-800">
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
                className="flex-1 p-2 border border-gray-200 dark:border-gray-600 rounded-lg outline-none bg-white dark:bg-gray-800 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />

              <button className="text-red-500 cursor-pointer dark:text-red-400 hover:text-red-700 dark:hover:text-red-600" onClick={() => deleteVariant(v.id)}>
                <GoTrash size={20} />
              </button>
            </div>
          ))}
        </div>

        {/* ADD VARIANT BUTTON */}
        {variants.length > 0 && (
          <button className="px-3 py-1 mt-2 text-sm text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white" onClick={addVariant}>
            + Add Variant
          </button>
        )}
      </div>
    </animated.div>
  );
};
