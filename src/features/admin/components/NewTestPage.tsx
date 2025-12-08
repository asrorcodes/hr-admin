import { useState } from "react";
import { GoPlus } from "react-icons/go";
import { MdOutlinePublish } from "react-icons/md";
import { RiShareBoxLine } from "react-icons/ri";
import { CreateTest } from "./CreateTest";
import { useDarkMode } from "../../../app/context/DarkModeProvider";
import { FiMoon, FiSun } from "react-icons/fi";

interface QuestionItem {
  question: string;
  answers: string[];
}

export const NewTestPage = () => {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [open, setOpen] = useState<boolean>(false);
  const [newQuestions , setNewQuestions] = useState<string>();
  const [questions, setQuestions] = useState<QuestionItem[]>([
    { question: "", answers: [""] },
  ]);
  const [activeTab, setActiveTab] = useState<"Question" | "Answers">(
    "Question"
  );

  

  const addAnswer = (index: number) => {
    const newQuestions = [...questions];
    newQuestions[index].answers.push("");
    setQuestions(newQuestions);
  };

  const handleAnswerChange = (
    qIndex: number,
    aIndex: number,
    value: string
  ) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].answers[aIndex] = value;
    setQuestions(newQuestions);
  };

  return (
    <div
      className={`flex w-full flex-wrap flex-col sm:flex-nowrap items-center p-6 `}
    >
      <div className="flex w-full items-center justify-between mb-4">
        <input
          className="h-full outline-none text-2xl placeholder:font-bold text-black dark:text-white dark:bg-gray-900 dark:placeholder-gray-400"
          placeholder="New test title"
          type="text"
        />
        <div className="flex gap-2">
          <button
            onClick={toggleDarkMode}
            className="flex items-center cursor-pointer justify-center bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 p-2 rounded-[9px] hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <button className="px-3 py-1 flex items-center gap-2 cursor-pointer bg-blue-500 text-white rounded-md hover:bg-blue-600">
            Share <RiShareBoxLine />
          </button>
          <button className="px-3 py-1 flex items-center gap-2 bg-red-500 text-white cursor-pointer rounded-md hover:bg-red-600">
            Publish <MdOutlinePublish />
          </button>
        </div>
      </div>

      {/* Panel */}
      <div className="w-full h-full flex flex-col transition-transform bg-white dark:bg-gray-900">
        {/* Tabs */}
        <div className="flex gap-4 border-b pl-2 border-gray-300 dark:border-gray-700">
          <button
            onClick={() => setActiveTab("Question")}
            className={`py-2 font-semibold cursor-pointer ${
              activeTab === "Question"
                ? "border-b-2 border-black dark:text-gray-400 dark:border-white"
                : "text-gray-500 dark:text-gray-600"
            }`}
          >
            Question
          </button>
          <button
            onClick={() => setActiveTab("Answers")}
            className={`py-2 font-semibold cursor-pointer ${
              activeTab === "Answers"
                ? "border-b-2 border-black dark:border-white dark:text-gray-400"
                : "text-gray-500 dark:text-gray-600"
            }`}
          >
            Answers
          </button>
        </div>

        {/* Questions / Answers */}
        <div className="flex h-full overflow-hidden">
          <div className="flex-1 h-full w-[30%] border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
            {questions.map((q, qIdx) => (
              <div key={qIdx} className="mb-6">
                {activeTab === "Question" && (
                  <>
                    <h3 className="text-lg py-4.5 font-bold border-b border-gray-300 dark:text-gray-400 dark:border-gray-700">
                      Questions
                    </h3>

                    {
                      newQuestions && (<div className="bg-gray-100 flex p-4 flex-col dark:bg-gray-800"><h3 className=" text-[20px]   dark:text-gray-300">{newQuestions}</h3>
                      <p className=" text-gray-500">Multiple choice</p></div>
                      )
                    }

                    {open ? (
                      <button  className="flex py-1 rounded-[9px] mt-5 items-center justify-center bg-gray-200 dark:bg-gray-700 text-black dark:text-white w-[95%]">
                        <GoPlus className="text-2xl" />
                        Add question
                      </button>
                    ) : (
                      <button
                        onClick={() => setOpen(true)}
                        className="mt-4 flex m-auto items-center justify-center gap-2 px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-black dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors cursor-pointer"
                      >
                        <GoPlus className="text-2xl" />
                        Create New Test
                      </button>
                    )}
                  </>
                )}

                {activeTab === "Answers" && (
                  <div className="mt-5">
                    {q.answers.map((ans, aIdx) => (
                      <input
                        key={aIdx}
                        type="text"
                        placeholder={`Answer ${aIdx + 1}`}
                        className="w-[90%] border border-gray-300 dark:border-gray-600 outline-none rounded-md p-2 mb-2 bg-white dark:bg-gray-800 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                        value={ans}
                        onChange={(e) =>
                          handleAnswerChange(qIdx, aIdx, e.target.value)
                        }
                      />
                    ))}
                    <button
                      onClick={() => addAnswer(qIdx)}
                      className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                    >
                      Add Answer
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <CreateTest setNewQuestions={setNewQuestions} setOpen={setOpen} open={open} />
        </div>
      </div>
    </div>
  );
};
