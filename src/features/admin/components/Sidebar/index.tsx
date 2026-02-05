import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { GrUserSettings } from "react-icons/gr";
import { GoPlus } from "react-icons/go";
import { useAuthStore } from "../../../auth/hooks/useAuthStore";
import { useFormApi } from "../../hooks/useFormApi";
import { SidebarHeader } from "./SidebarHeader";
import { SidebarProfile } from "./SidebarProfile";
import { SidebarTests } from "./SidebarTests";
import type { SidebarItem } from "../../../../types/common.types";

interface SidebarProps {
  setQuestionpart?: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar = (_props: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuthStore();
  const { getAllForms, forms, deleteForm } = useFormApi();
  const [isCollapsed, setIsCollapsed] = useState(false);
  // Keep dropdown open by default on any test-related route,
  // so it doesn't visually close-then-open on navigation.
  const [testsOpen, setTestsOpen] = useState<boolean>(() =>
    /\/(questions|results|settings)\//.test(location.pathname)
  );
  const [profileOpen, setProfileOpen] = useState(false);
  const [expandedTests, setExpandedTests] = useState<Set<string>>(new Set());

  const expandedTestsRef = useRef<Set<string>>(new Set());

  // Initial load of forms (run once on mount)
  useEffect(() => {
    // Initial load: fetch forms once and cache them.
    // Subsequent mounts will reuse cached data inside getAllForms.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    getAllForms();
  }, []);

  useEffect(() => {
    expandedTestsRef.current = expandedTests;
  }, [expandedTests]);

  useEffect(() => {
    const path = location.pathname;
    const formIdMatch = path.match(/\/(questions|results|settings)\/([^/]+)/);
    if (formIdMatch) {
      const formId = formIdMatch[2];
      if (!expandedTestsRef.current.has(formId)) {
        setExpandedTests((prev) => {
          const newSet = new Set(prev);
          newSet.add(formId);
          return newSet;
        });
      }
    }
  }, [location.pathname]);

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);
  const toggleTests = () => {
    setTestsOpen(!testsOpen);
    // We no longer refetch here; forms list is cached and only
    // refreshed explicitly after creating/deleting forms.
  };
  const toggleProfile = () => setProfileOpen(!profileOpen);

  const toggleTest = (testId: string) => {
    setExpandedTests((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(testId)) {
        newSet.delete(testId);
      } else {
        newSet.add(testId);
      }
      return newSet;
    });
  };

  const handleSelectTestSection = (
    testId: string,
    section: string,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();
    e.preventDefault();

    if (!expandedTests.has(testId)) {
      setExpandedTests((prev) => {
        const newSet = new Set(prev);
        newSet.add(testId);
        return newSet;
      });
    }

    if (section === "Questions") {
      navigate(`/questions/${testId}`);
    } else if (section === "Results") {
      // Save formId to localStorage for Results page
      localStorage.setItem("formId", testId);
      navigate(`/results/${testId}`);
    } else if (section === "Settings") {
      navigate(`/settings/${testId}`);
    }
  };

  const handleDeleteForm = async (formId: string, e: React.MouseEvent) => {
    e.stopPropagation();

    if (window.confirm("Are you sure you want to delete this test?")) {
      const success = await deleteForm(formId);
      if (success) {
        getAllForms();
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const generalItems: SidebarItem[] = [{ title: "Staff", link: "/dashboard" }];

  return (
    <div
      className={`
        h-screen flex flex-col justify-between border-r border-gray-200 bg-white
        transition-all duration-300
        ${isCollapsed ? "w-[70px]" : "w-[300px]"}
      `}
    >
      <SidebarHeader isCollapsed={isCollapsed} onToggle={toggleSidebar} />

      <div className="flex-1 overflow-hidden px-2 py-4 flex flex-col">
        {!isCollapsed && (
          <p className="text-sm uppercase text-gray-500 px-2 mb-2">General</p>
        )}

        <ul className="flex flex-col gap-1">
          {generalItems.map((item) => (
            <li key={item.link}>
              <Link
                to={item.link}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg
                  text-blue-600 font-medium
                  bg-blue-50 hover:bg-blue-100 transition-colors
                  ${isCollapsed ? "justify-center" : ""}
                `}
              >
                <GrUserSettings size={20} />
                {!isCollapsed && item.title}
              </Link>
            </li>
          ))}
        </ul>

        <SidebarTests
          isCollapsed={isCollapsed}
          isOpen={testsOpen}
          forms={forms}
          expandedTests={expandedTests}
          onToggle={toggleTests}
          onToggleTest={toggleTest}
          onSelectSection={handleSelectTestSection}
          onDeleteForm={handleDeleteForm}
        />

        <button
          onClick={() => navigate("/dashboard/new-test")}
          className={`
            mt-4 flex items-center justify-center gap-2 px-3 py-2 rounded-lg
            bg-gray-200 hover:bg-gray-300 transition-colors cursor-pointer
            ${isCollapsed ? "justify-center" : "w-[70%] mx-auto"}
          `}
        >
          <GoPlus className="text-2xl" />
          {!isCollapsed && "Create New Test"}
        </button>
      </div>

      <SidebarProfile
        isCollapsed={isCollapsed}
        isOpen={profileOpen}
        onToggle={toggleProfile}
        onLogout={handleLogout}
      />
    </div>
  );
};

export default Sidebar;
