import Sidebar from "../features/admin/components/Sidebar";
import { NewTestPage } from "../features/admin/components/NewTestPage";
import { UsersTable } from "../features/admin/components/UserTable";
import { useState } from "react";

export const Dashboard = () => {
  const [questionpart, setQuestionpart] = useState<boolean>(false);
  return (
    <div className="flex h-screen dark:bg-gray-900 relative">
      <Sidebar
        setQuestionpart={setQuestionpart}
      />

      {questionpart === true? <NewTestPage /> : <UsersTable />}
    </div>
  );
};
