import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SuccesseMessage from "../features/auth/components/ForgotPasswordForm/components/SuccesseMessage";
import { OTPInput } from "../features/auth/components/ForgotPasswordForm/components/OtpInput";

export const ForgotPasswordForm = () => {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpCompleted, setOtpCompleted] = useState(false);

  const [time, setTime] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const [enteredOTP, setEnteredOTP] = useState("");
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifySuccess, setVerifySuccess] = useState(false);
  const [verifyError, setVerifyError] = useState(false);

  // 📌 Faqat shu raqamga ruxsat beramiz
  const REGISTERED_NUMBER = "+998910406478";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);

    // ❌ Raqam mos emas → error chiqaramiz
    if (email !== REGISTERED_NUMBER) {
      setTimeout(() => {
        setLoading(false);
        setError("Number is not Registered. Please check phone number");
      }, 600);
      return;
    }

    // ✔ Raqam to'g'ri → OTP bo‘limiga o‘tamiz
    setError("");
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTime(60);
      setCanResend(false);
    }, 700);
  };

  useEffect(() => {
    if (!success || time <= 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [success, time]);

  const handleResend = () => {
    setTime(60);
    setCanResend(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleVerify = () => {
    setVerifyLoading(true);
    setVerifyError(false);
    setVerifySuccess(false);

    setTimeout(() => {
      if (enteredOTP === "2222") {
        setVerifySuccess(true);
        setSuccess(false);
      } else {
        setVerifyError(true);
      }
      setVerifyLoading(false);
    }, 900);
  };

  if (verifySuccess) return <SuccesseMessage />;

  // ================= OTP PAGE ===================
  if (success) {
    return (
      <div className="flex  justify-center items-center h-screen bg-gray-100 dark:bg-gray-900">
        <form className="flex flex-col gap-2 w-96 p-4 rounded  dark:text-gray-200">
          <h2 className="text-2xl font-bold">Confirm Phone Number</h2>
          <p className="text-gray-400 text-sm dark:text-gray-300">
            Please enter the code sent to your phone number.
          </p>

          <OTPInput
            length={4}
            onComplete={(code) => {
              setEnteredOTP(code);
              setOtpCompleted(true);
              setVerifyError(false);
              setVerifySuccess(false);
            }}
          />

          {verifyError && (
            <p className="text-red-500 text-sm text-center mt-1">
              Incorrect code
            </p>
          )}

          <p className="text-gray-400 text-sm mt-2 text-center dark:text-gray-300">
            {canResend ? (
              <button onClick={handleResend} className="text-red-500 underline">
                Send new code
              </button>
            ) : (
              `Send new code in ${formatTime(time)}`
            )}
          </p>

          <div className="flex justify-between mt-4 items-center">
            <Link
              to="/"
              className="text-red-500 hover:underline text-[16px] flex items-center gap-1"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
              Back to Login
            </Link>

            <button
              type="button"
              onClick={handleVerify}
              disabled={!otpCompleted || verifyLoading}
              className={`p-2 px-8 rounded-[9px] font-bold text-white transition ${
                !otpCompleted || verifyLoading
                  ? "bg-gray-200 dark:bg-gray-700 cursor-not-allowed"
                  : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {verifyLoading ? "Verifying..." : "Verify Code"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // ================= LOGIN PAGE ===================
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 dark:bg-gray-900">
      <form className="flex flex-col gap-2 w-96 p-4 rounded  dark:text-gray-200">
        <>
          <h2 className="text-2xl font-bold">Forgot Password</h2>
          <p className="text-gray-700 text-sm dark:text-gray-300">
            Enter your phone number and we'll send you a code to reset your
            password.
          </p>

          <p className="mt-3 font-bold text-[14px]">Phone Number</p>

          <input
            type="tel"
            placeholder="+998"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            className="border-2 border-gray-300 p-2 rounded-[9px] bg-white 
                       focus:outline-none focus:ring-2 focus:ring-red-500 
                       dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />

          {error && <p className="text-red-500 text-[14px]">{error}</p>}

          <button
            type="submit"
            onClick={handleSubmit}
            disabled={!email || loading}
            className={`mt-3 p-2 rounded-[9px] text-white font-bold ${
              !email || loading
                ? "bg-gray-200 cursor-not-allowed dark:bg-gray-700"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {loading ? "Loading..." : "Send Code"}
          </button>
        </>
      </form>
    </div>
  );
};
