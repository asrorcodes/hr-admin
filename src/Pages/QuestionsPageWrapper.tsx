import { Sidebar, QuestionsPage } from "../features/admin/components";

export const QuestionsPageWrapper = () => {
  return (
    <div className="flex h-screen bg-white relative overflow-hidden">
      <Sidebar />

      <div className="flex-1 overflow-hidden overflow-y-auto">
        <QuestionsPage />
      </div>
    </div>
  );
};
