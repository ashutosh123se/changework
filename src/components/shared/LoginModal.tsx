"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSite } from "@/components/providers/SiteProvider";

export function AuthCard({
  initialMode = "signup",
  onClose,
}: {
  initialMode?: "signup" | "login";
  onClose?: () => void;
}) {
  const [mode, setMode] = useState<"signup" | "login">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const isSignup = mode === "signup";
  const isValid = isSignup
    ? name.trim().length > 0 && email.trim().includes("@") && password.length >= 4
    : email.trim().includes("@") && password.length >= 4;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) {
      setNotice("Please fill in all required fields with a valid email and password (4+ chars).");
      return;
    }
    setNotice(
      "Authentication requires connecting the Graphy learner auth endpoint (pending production credentials)."
    );
  };

  return (
    <div className="w-full max-w-[420px] rounded-lg bg-white p-8 shadow-2xl relative text-[#232228]">
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute right-5 top-5 text-gray-500 hover:text-gray-900 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      )}

      <h2 className="text-[22px] font-bold text-[#1D2939] mb-6">
        {isSignup ? "Create an Account" : "Log in"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignup && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setNotice(null);
            }}
            className="w-full rounded-md border border-gray-200 px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:border-[#317AE7] focus:outline-none"
          />
        )}

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setNotice(null);
          }}
          className="w-full rounded-md border border-gray-200 px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:border-[#317AE7] focus:outline-none"
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setNotice(null);
            }}
            className="w-full rounded-md border border-gray-200 px-3.5 py-2.5 pr-10 text-sm text-gray-800 placeholder-gray-400 focus:border-[#317AE7] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>

        <button
          type="submit"
          className={`w-full rounded-md py-2.5 text-sm font-semibold text-white transition-colors ${
            isValid
              ? "bg-[#317AE7] hover:bg-[#2466cc] cursor-pointer"
              : "bg-[#B7C7F7] hover:bg-[#9fb5f5] cursor-pointer"
          }`}
        >
          {isSignup ? "Next" : "Log in"}
        </button>
      </form>

      {notice && (
        <div className="mt-3 rounded border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-blue-900">
          {notice}
        </div>
      )}

      <div className="my-5 flex items-center gap-3 text-xs text-gray-500">
        <div className="h-px flex-1 bg-gray-300" />
        <span>Or</span>
        <div className="h-px flex-1 bg-gray-300" />
      </div>

      <button
        type="button"
        onClick={() =>
          setNotice(
            "Google OAuth sign-in is handled via Graphy authentication in production (pending OAuth configuration)."
          )
        }
        className="flex w-full items-center justify-center gap-2.5 rounded-md border border-gray-200 bg-white py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 48 48">
          <path
            fill="#FFC107"
            d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
          />
          <path
            fill="#FF3D00"
            d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
          />
          <path
            fill="#4CAF50"
            d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
          />
          <path
            fill="#1976D2"
            d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
          />
        </svg>
        <span>Continue with Google</span>
      </button>

      <div className="mt-5 text-center text-sm text-gray-600">
        {isSignup ? (
          <>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setNotice(null);
              }}
              className="font-bold text-gray-900 hover:underline"
            >
              Log in
            </button>
          </>
        ) : (
          <>
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setNotice(null);
              }}
              className="font-bold text-gray-900 hover:underline"
            >
              Create an Account
            </button>
          </>
        )}
      </div>

      <p className="mt-4 text-center text-[11px] leading-relaxed text-gray-500">
        By continuing, you agree to our{" "}
        <Link href="/termsofuse" onClick={onClose} className="underline hover:text-gray-800">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacypolicy" onClick={onClose} className="underline hover:text-gray-800">
          Privacy Policy
        </Link>
      </p>

      <p className="mt-4 text-center text-xs text-gray-700">
        Unable to Login? We are here -{" "}
        <a href="mailto:ap@chageworx.in" className="font-semibold text-gray-900 hover:underline">
          ap@chageworx.in
        </a>
      </p>
    </div>
  );
}

export function LoginModal() {
  const { loginOpen, loginMode, closeLogin } = useSite();

  if (!loginOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Account Login"
    >
      <div className="fixed inset-0" onClick={closeLogin} />
      <div className="relative z-10 w-full max-w-[420px]">
        <AuthCard initialMode={loginMode} onClose={closeLogin} />
      </div>
    </div>
  );
}
