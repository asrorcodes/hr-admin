import { Routes, Route } from "react-router-dom";
import { LoginForm } from "./pages/LoginForm";
import { ForgotPasswordForm } from "./pages/ForgotPasswordForm";
import { Dashboard } from "./pages/DashboardPage";
import { NewTestPageWrapper } from "./pages/NewTestPageWrapper";
import { QuestionsPageWrapper } from "./pages/QuestionsPageWrapper";
import { ResultsPageWrapper } from "./pages/ResultsPageWrapper";
import { SettingsPageWrapper } from "./pages/SettingsPageWrapper";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginForm />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/forgot-password" element={<ForgotPasswordForm />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/new-test" element={<NewTestPageWrapper />} />
      <Route path="/questions/:formId" element={<QuestionsPageWrapper />} />
      <Route path="/results/:formId" element={<ResultsPageWrapper />} />
      <Route path="/settings/:formId" element={<SettingsPageWrapper />} />
    </Routes>
  );
};

export default App;
