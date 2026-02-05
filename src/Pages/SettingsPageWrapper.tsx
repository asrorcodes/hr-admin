import { Sidebar, SettingsPage } from "../features/admin/components";

export const SettingsPageWrapper = () => {
  return (
    <div className="flex h-screen bg-white relative overflow-hidden">
      <Sidebar />

      <div className="flex-1 overflow-hidden overflow-y-auto">
        <SettingsPage />
      </div>
    </div>
  );
};
