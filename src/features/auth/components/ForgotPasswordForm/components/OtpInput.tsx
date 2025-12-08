import React, { useEffect, useRef, useState } from "react";

interface OTPInputProps {
  length?: number;
  onComplete?: (otp: string) => void;
  verifyCode?: string;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  length = 4,
  onComplete,
  verifyCode,
}) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const [status, setStatus] = useState<
    "idle" | "verifying" | "success" | "error"
  >("idle");

  // Auto-focus first input
  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const setInputRef = (el: HTMLInputElement | null, idx: number) => {
    inputsRef.current[idx] = el;
  };

  const handleChange = (val: string, index: number) => {
    const digit = val.replace(/\D/g, "").slice(0, 1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (digit && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newOtp.every((v) => v)) {
      const code = newOtp.join("");

      if (verifyCode) {
        setStatus("verifying");
        setTimeout(() => {
          code === verifyCode ? setStatus("success") : setStatus("error");
          onComplete?.(code);
        }, 700);
      } else {
        onComplete?.(code);
      }
    } else {
      setStatus("idle");
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];

      if (otp[index]) {
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        newOtp[index - 1] = "";
        inputsRef.current[index - 1]?.focus();
        setOtp(newOtp);
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  // Border rangini statusga qarab aniqlash
  const getBorderClass = () => {
    if (status === "success") return "border-green-500";
    if (status === "error") return "border-red-500";
    return "border-gray-400 dark:border-gray-600 focus:border-red-500";
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex gap-12">
        {Array.from({ length }).map((_, idx) => (
          <input
            key={idx}
            ref={(el) => setInputRef(el, idx)}
            inputMode="numeric"
            pattern="\d*"
            maxLength={1}
            value={otp[idx]}
            onChange={(e) => handleChange(e.target.value, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            type="text"
            className={`
              w-12 h-10 text-center text-lg bg-transparent outline-none 
              border-b-2 transition-colors duration-200
              text-gray-900 dark:text-gray-100
              ${getBorderClass()}
            `}
          />
        ))}
      </div>

      <div className="mt-2 ">
        {status === "verifying" && (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Verifying...
          </span>
        )}
        {status === "success" && (
          <span className="text-sm text-green-600">Success</span>
        )}
        {status === "error" && (
          <span className="text-sm text-red-600">Incorrect code</span>
        )}
      </div>
    </div>
  );
};
