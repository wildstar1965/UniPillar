"use client";

import { useState } from "react";

import { forgotPassword } from "@/lib/api/auth.api";

interface ForgotPasswordFormProps {
  onSuccess: (email: string) => void;
}

export default function ForgotPasswordForm({
  onSuccess,
}: ForgotPasswordFormProps) {
  const [email, setEmail] = useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleForgotPassword =
    async () => {
      try {
        setLoading(true);
        setError("");

        await forgotPassword({
          email,
        });

        onSuccess(email);
      } catch (err: any) {
        setError(
          err?.response?.data?.message ||
            "Something went wrong",
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-[#111827]">
          Recover Access
        </h2>

        <p className="text-sm text-[#6B7280]">
          Enter your registered email to receive an OTP.
        </p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-[#111827] block">
          Email 
        </label>

        <input
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          type="text"
          placeholder="name@college.edu or 9999999999"
          className="w-full h-14 px-4 rounded-2xl border-2 border-[#D1D5DB] bg-white text-[#111827] outline-none transition-all focus:border-[#10B981] focus:shadow-[0_0_0_4px_rgba(16,185,129,0.15)]"
        />
      </div>

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleForgotPassword}
        disabled={loading}
        className="w-full h-14 rounded-2xl bg-[#10B981] hover:bg-[#059669] disabled:opacity-60 text-white font-bold text-lg transition-all duration-300 shadow-lg shadow-emerald-200"
      >
        {loading
          ? "Sending OTP..."
          : "Send OTP"}
      </button>
    </div>
  );
}