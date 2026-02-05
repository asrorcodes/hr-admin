import { Sidebar, NewTestPage, UsersTable } from "../features/admin/components";
import { useState } from "react";

export const Dashboard = () => {
  const [questionpart, setQuestionpart] = useState<boolean>(false);
  return (
    <div className="flex h-screen bg-white relative overflow-hidden">
      <Sidebar
        setQuestionpart={setQuestionpart}
      />

      <div className="flex-1 overflow-hidden">
        {questionpart === true? <NewTestPage /> : <UsersTable />}
      </div>
    </div>
  );
};
