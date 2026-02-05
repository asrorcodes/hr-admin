import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useLogin } from "../features/auth/hooks/useLogin";

export const LoginForm = () => {
  const navigate = useNavigate();
  const { login, loading, error } = useLogin();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      return;
    }

    const response = await login({ username, password });
    if (response) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="flex shadow-lg w-full h-screen justify-center items-center gap-4 mx-auto bg-gray-100">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-left text-gray-900">Sign In</h2>

        <label className="text-[14px] text-gray-700">Username</label>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border-2 border-gray-300 p-1.5 rounded-[10px] bg-white text-gray-900 w-full"
        />

        <label className="text-[14px] text-gray-700 mt-2">Password</label>
        <div className="relative">
          <input
            type={showPassword ? "password" : "text"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-2 border-gray-300 bg-white text-gray-900 p-1.5 pr-10 rounded-[10px] w-full"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? <FiEyeOff className="w-5 h-5 cursor-pointer" /> : <FiEye className="w-5 h-5 cursor-pointer" />}
          </button>
        </div>
        {error && <p className="text-red-500 text-[14px]">{error}</p>}

        <div className="flex justify-between mt-2">
          <label className="flex items-center gap-2 text-[14px] cursor-pointer text-gray-700">
            <input type="checkbox" className="w-4 h-4 accent-red-500" />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-[14px] text-red-500 hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={!username || !password || loading}
          className={`mt-3 p-2 rounded-[9px] font-bold w-full ${
            !username || !password || loading
              ? "bg-gray-200 text-gray-300 cursor-not-allowed"
              : "bg-red-500 text-white hover:bg-red-400"
          }`}
        >
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </div>
  );
};
