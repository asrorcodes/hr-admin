// features/admin/components/Sidebar.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import type { SidebarItem } from "../types/adminTypes";
import { GrUserSettings } from "react-icons/gr";
import { LuBookOpenText, LuPanelLeftClose, LuPanelRightClose } from "react-icons/lu";
import { GoPlus } from "react-icons/go";

interface SidebarProps {
  setQuestionpart: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar = ({ setQuestionpart }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [testsOpen, setTestsOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState<string | null>(null);

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);
  const toggleTests = () => setTestsOpen(!testsOpen);
  const handleSelectTest = (test: string) =>
    setSelectedTest(selectedTest === test ? null : test);

  const generalItems: SidebarItem[] = [{ title: "Staff", link: "/dashboard" }];
  const testItems: SidebarItem[] = [
    { title: "Test 1", link: "/admin/tests/1" },
    { title: "Test 2", link: "/admin/tests/2" },
    { title: "Test 3", link: "/admin/tests/3" },
  ];

  return (
    <div
      className={`
        h-screen flex flex-col justify-between border-r dark:border-gray-700 border-gray-200 bg-white dark:bg-gray-900
        transition-all duration-300
        ${isCollapsed ? "w-[70px]" : "w-[350px]"}
      `}
    >
      {/* Logo / Toggle */}
      <div
        className={`flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 ${
          isCollapsed ? "justify-center" : ""
        }`}
      >
        {!isCollapsed && <h2 className="text-xl font-bold whitespace-nowrap text-gray-900 dark:text-gray-100">Logo</h2>}
        <button onClick={toggleSidebar} className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white">
          {isCollapsed ? <LuPanelRightClose className="cursor-pointer" size={22} /> : <LuPanelLeftClose className="cursor-pointer" size={22} />}
        </button>
      </div>

      {/* Main Menu */}
      <div className="flex-1 overflow-hidden px-2 py-4 flex flex-col">
        {!isCollapsed && <p className="text-sm uppercase text-gray-500 dark:text-gray-400 px-2 mb-2">General</p>}

        <ul className="flex flex-col gap-1">
          {generalItems.map((item) => (
            <li key={item.link}>
              <Link
                to={item.link}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg
                  text-gray-700 dark:text-gray-200 font-medium
                  bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors
                  ${isCollapsed ? "justify-center" : ""}
                `}
              >
                <GrUserSettings size={20} />
                {!isCollapsed && item.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* TESTS */}
        <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-3">
          <button
            onClick={toggleTests}
            className={`
              flex items-center justify-between px-3 py-2
              cursor-pointer
              rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
              w-full text-gray-700 dark:text-gray-200 font-medium
              ${isCollapsed ? "justify-center" : ""}
            `}
          >
            <div className="flex items-center gap-3">
              <LuBookOpenText size={20} />
              {!isCollapsed && "Tests"}
            </div>
            {!isCollapsed && (testsOpen ? <MdKeyboardArrowDown /> : <MdKeyboardArrowRight />)}
          </button>

          {testsOpen && !isCollapsed && (
            <ul className="pl-1 mt-2 flex flex-col gap-1">
              {testItems.map((item) => (
                <li key={item.link}>
                  <button
                    onClick={() => handleSelectTest(item.title)}
                    className={`
                      flex items-center gap-2 w-full px-2 py-2 rounded-lg
                      hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm
                      ${selectedTest === item.title
                        ? "bg-gray-200 dark:bg-gray-700 font-semibold"
                        : "text-gray-700 dark:text-gray-200"}
                    `}
                  >
                    <LuBookOpenText size={18} />
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Create test */}
        <button
          onClick={() => setQuestionpart(true)}
          className={`
            mt-4 flex items-center justify-center gap-2 px-3 py-2 rounded-lg
            bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:text-white dark:hover:bg-gray-600 transition-colors cursor-pointer
            ${isCollapsed ? "justify-center" : "w-[70%] mx-auto"}
          `}
        >
          <GoPlus className="text-2xl" />
          {!isCollapsed && "Create New Test"}
        </button>
      </div>

      {/* PROFILE */}
      <div
        className={`
          p-4 border-t border-gray-200 dark:border-gray-700 flex items-center gap-3 transition-all
          ${isCollapsed ? "justify-center" : ""}
        `}
      >
        <img
          src="https://kclpure.kcl.ac.uk/portal/files-asset/343852976/james_graham_profile_500px.jpg/"
          alt="profile"
          className="rounded-full w-[38px] h-[38px]"
        />
        {!isCollapsed && (
          <div>
            <p className="font-semibold text-gray-800 dark:text-gray-100">John Doe</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Administrator</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
