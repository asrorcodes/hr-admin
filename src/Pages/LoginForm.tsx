import { useState } from "react";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
import { Link, useNavigate } from "react-router-dom";

export const LoginForm = () => {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);

  const [errorNumber, setErrorNumber] = useState("");
  const [errorPassword, setErrorPassword] = useState("");

  const user = { phone: "+998910406478", password: "123456789" };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorNumber("");
    setErrorPassword("");

    if (phone !== user.phone) {
      setErrorNumber("Number is not Registered. Please check phone number");
      return;
    }
    if (password !== user.password) {
      setErrorPassword("Wrong password. Please check password and try again");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="SignForm flex shadow-lg w-full h-screen justify-center items-center gap-4 mx-auto bg-gray-100 dark:bg-gray-900">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">

        <h2 className="text-2xl font-bold text-left text-gray-900 dark:text-gray-100">Sign In</h2>

        {/* Phone Input */}
        <label className="text-[14px] text-gray-700 dark:text-gray-300">Phone Number</label>
        <input
          type="tel"
          placeholder="+998 91 040 64 78"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border-2 border-gray-300 dark:border-gray-600 p-1.5 pr-35 rounded-[10px] bg-white dark:bg-gray-700 dark:text-white"
        />
        {errorNumber && <p className="text-red-500 text-[14px]">{errorNumber}</p>}

        {/* Password Input */}
        <label className="text-[14px] text-gray-700 dark:text-gray-300 mt-2">Password</label>
        <div className="relative">
          <input
            type={showPassword ? "password" : "text"}
            placeholder="123456789"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white p-1.5 pr-10 rounded-[10px] w-full"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-300"
          >
            {showPassword ? <EyeSlashIcon className="w-5 h-5 cursor-pointer" /> : <EyeIcon className="w-5 h-5 cursor-pointer" />}
          </button>
        </div>
        {errorPassword && <p className="text-red-500 text-[14px]">{errorPassword}</p>}

        {/* Remember & Forgot */}
        <div className="Remember flex justify-between mt-2">
          <label className="flex items-center gap-2 text-[14px] cursor-pointer text-gray-700 dark:text-gray-300">
            <input type="checkbox" className="w-4 h-4 accent-red-500" />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-[14px] text-red-500 hover:underline">
            Forgot password?
          </Link>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          disabled={!phone || !password}
          className={`mt-3 p-2 rounded-[9px] font-bold w-full ${
            !phone || !password
              ? "bg-gray-200 text-gray-300 cursor-not-allowed dark:bg-gray-700"
              : "bg-red-500 text-white hover:bg-red-400 dark:bg-red-600 dark:hover:bg-red-700"
          }`}
        >
          Log in
        </button>
      </form>
    </div>
  );
};
