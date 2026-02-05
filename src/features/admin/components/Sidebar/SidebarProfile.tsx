import { FiLogOut } from "react-icons/fi";
import { MdKeyboardArrowDown } from "react-icons/md";

interface SidebarProfileProps {
  isCollapsed: boolean;
  isOpen: boolean;
  onToggle: () => void;
  onLogout: () => void;
}

export const SidebarProfile = ({
  isCollapsed,
  isOpen,
  onToggle,
  onLogout,
}: SidebarProfileProps) => {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className={`
          w-full p-4 border-t border-gray-200 flex items-center gap-3 transition-all
          hover:bg-gray-50
          ${isCollapsed ? "justify-center" : ""}
        `}
      >
        <img
          src="https://kclpure.kcl.ac.uk/portal/files-asset/343852976/james_graham_profile_500px.jpg/"
          alt="profile"
          className="rounded-full w-[38px] h-[38px]"
        />
        {!isCollapsed && (
          <div className="flex-1 text-left">
            <p className="font-semibold text-gray-800">Ism Familiya</p>
            <p className="text-sm text-gray-500">Administrator</p>
          </div>
        )}
        {!isCollapsed && (
          <MdKeyboardArrowDown
            className={`text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
            size={20}
          />
        )}
      </button>

      {isOpen && !isCollapsed && (
        <div className="absolute bottom-full left-0 right-0 mb-2 mx-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-100 transition-colors text-red-600"
          >
            <FiLogOut size={18} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      )}

      {isCollapsed && (
        <div className="absolute bottom-full left-full ml-2 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-50">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-100 transition-colors text-red-600 whitespace-nowrap"
          >
            <FiLogOut size={18} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      )}
    </div>
  );
};
