import { memo } from "react";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { LuBookOpenText } from "react-icons/lu";
import { HiCheckCircle } from "react-icons/hi2";
import { GoTrash } from "react-icons/go";
import type { Form } from "../../../../types/form.types";

interface SidebarTestsProps {
  isCollapsed: boolean;
  isOpen: boolean;
  forms: Form[];
  expandedTests: Set<string>;
  // Optional: we no longer re-render on section change
  selectedTestSection?: { testId: string; section: string } | null;
  onToggle: () => void;
  onToggleTest: (testId: string) => void;
  onSelectSection: (testId: string, section: string, e: React.MouseEvent) => void;
  onDeleteForm: (formId: string, e: React.MouseEvent) => void;
}

const sections = ["Questions", "Results", "Settings"];

const SidebarTestsComponent = ({
  isCollapsed,
  isOpen,
  forms,
  expandedTests,
  selectedTestSection,
  onToggle,
  onToggleTest,
  onSelectSection,
  onDeleteForm,
}: SidebarTestsProps) => {
  if (isCollapsed) return null;

  return (
    <div className="mt-6 border-t border-gray-200 pt-3">
      <button
        onClick={onToggle}
        className="flex items-center justify-between px-3 py-2 cursor-pointer rounded-lg hover:bg-gray-100 transition-colors w-full text-gray-700 font-medium"
      >
        <div className="flex items-center gap-3">
          <LuBookOpenText size={20} />
          Tests
        </div>
        {isOpen ? <MdKeyboardArrowDown /> : <MdKeyboardArrowUp className="-rotate-90" />}
      </button>

      {isOpen && (
        <ul className="pl-1 mt-2 flex flex-col gap-1 max-h-64 overflow-y-auto">
          {forms.length > 0 ? (
            forms.map((form) => {
              const testId = form.id;
              const isExpanded = expandedTests.has(testId);
              
              return (
                <li key={testId} className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleTest(testId);
                      }}
                      className={`
                        flex items-center justify-between flex-1 px-2 py-2 rounded-lg
                        hover:bg-gray-100 transition-colors text-sm text-left
                        ${isExpanded ? "bg-gray-200 font-semibold" : "text-gray-700"}
                      `}
                      title={form.name}
                    >
                      <div className="flex items-center gap-2">
                        <HiCheckCircle size={18} />
                        <span className="truncate">{form.name}</span>
                      </div>
                      {isExpanded ? <MdKeyboardArrowUp size={18} /> : <MdKeyboardArrowDown size={18} />}
                    </button>
                    <button
                      onClick={(e) => onDeleteForm(testId, e)}
                      className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                      title="Delete test"
                    >
                      <GoTrash size={16} />
                    </button>
                  </div>

                  {isExpanded && (
                    <ul
                      className="pl-6 mt-1 flex flex-col gap-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {sections.map((section) => {
                        const isSelected =
                          selectedTestSection?.testId === testId &&
                          selectedTestSection?.section === section;
                        return (
                          <li
                            key={section}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                                onSelectSection(testId, section, e);
                              }}
                              className={`
                                flex items-center gap-2 w-full px-2 py-1.5 rounded-lg
                                hover:bg-gray-100 transition-colors text-sm text-left
                                ${isSelected
                                  ? "bg-gray-200 font-semibold text-gray-900"
                                  : "text-gray-700"}
                              `}
                            >
                              {section}  
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })
          ) : (
            <li className="px-2 py-2 text-sm text-gray-500">No tests yet</li>
          )}
        </ul>
      )}
    </div>
  );
};

export const SidebarTests = memo(
  SidebarTestsComponent,
  (prev, next) => {
    // If collapsed state or open state changed, re-render
    if (prev.isCollapsed !== next.isCollapsed) return false;
    if (prev.isOpen !== next.isOpen) return false;

    // Forms: re-render only when list (ids) actually changes
    if (prev.forms.length !== next.forms.length) return false;
    for (let i = 0; i < prev.forms.length; i++) {
      if (prev.forms[i].id !== next.forms[i].id) return false;
      if (prev.forms[i].name !== next.forms[i].name) return false;
    }

    // Expanded tests set: compare size + contents
    if (prev.expandedTests.size !== next.expandedTests.size) return false;
    for (const id of prev.expandedTests) {
      if (!next.expandedTests.has(id)) return false;
    }

    // We intentionally ignore selectedTestSection so that
    // clicking Questions/Results/Settings does not trigger re-render.
    // Handlers are assumed stable from parent.
    return true; // props effectively the same -> skip re-render
  }
);
