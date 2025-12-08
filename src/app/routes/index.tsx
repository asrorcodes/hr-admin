import { Routes, Route } from "react-router-dom";
import { LoginForm } from "../../Pages/LoginForm";
import { ForgotPasswordForm } from "../../Pages/ForgotPasswordForm";
import { Dashboard } from "../../Pages/DashboardPage";

export const AppRoutes = () => {
  return (
    <Routes >
      <Route path="/" element={<LoginForm />} />
      <Route path="/forgot-password" element={<ForgotPasswordForm />} />
       <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
};
