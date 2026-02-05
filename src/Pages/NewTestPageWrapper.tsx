import { Sidebar, NewTestPage } from "../features/admin/components";
import { useNavigate } from "react-router-dom";

export const NewTestPageWrapper = () => {
  const navigate = useNavigate();

  const setQuestionpart: React.Dispatch<React.SetStateAction<boolean>> = (value) => {
    const booleanValue = typeof value === "function" ? value(false) : value;
    if (!booleanValue) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="flex h-screen bg-white relative overflow-hidden">
      <Sidebar setQuestionpart={setQuestionpart} />

      <div className="flex-1 overflow-hidden">
        <NewTestPage />
      </div>
    </div>
  );
};
