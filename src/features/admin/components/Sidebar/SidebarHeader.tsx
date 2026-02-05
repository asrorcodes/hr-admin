import { LuPanelLeftClose, LuPanelRightClose } from "react-icons/lu";
import Logo from "../../../../assets/icons/Logo.svg";

interface SidebarHeaderProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export const SidebarHeader = ({ isCollapsed, onToggle }: SidebarHeaderProps) => {
  return (
    <div
      className={`flex items-center justify-between p-4 border-b border-gray-200 ${
        isCollapsed ? "justify-center" : ""
      }`}
    >
      {!isCollapsed && (
        <img src={Logo} alt="MIO BEAUTY HR department" className="h-8" />
      )}
      <button onClick={onToggle} className="text-gray-600 hover:text-black">
        {isCollapsed ? (
          <LuPanelRightClose className="cursor-pointer" size={22} />
        ) : (
          <LuPanelLeftClose className="cursor-pointer" size={22} />
        )}
      </button>
    </div>
  );
};
