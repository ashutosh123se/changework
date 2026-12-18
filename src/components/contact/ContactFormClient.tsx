"use client";

import React, { useState } from "react";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!mobile.trim() || mobile.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid mobile number.");
      return;
    }
    if (!message.trim()) {
      setError("Please enter a message.");
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="min-h-[600px] bg-white py-14 px-4 text-[#232228]">
      <div className="mx-auto max-w-[480px] text-center">
        <h1 className="text-3xl font-extrabold text-[#0A0959]">Contact us</h1>
        <p className="mt-2 text-sm text-[#475467]">
          Please fill the form below to reach us
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 rounded-2xl bg-[#EFF5FE] p-7 md:p-8 text-left space-y-5"
        >
          <div>
            <label htmlFor="cw-contact-name" className="block text-xs font-bold text-[#1D2939] mb-2">
              Name
            </label>
            <input
              id="cw-contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-full border border-transparent bg-white px-4 py-3 text-sm text-gray-800 focus:border-[#317AE7] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cw-contact-email" className="block text-xs font-bold text-[#1D2939] mb-2">
              Email
            </label>
            <input
              id="cw-contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-full border border-transparent bg-white px-4 py-3 text-sm text-gray-800 focus:border-[#317AE7] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cw-contact-mobile" className="block text-xs font-bold text-[#1D2939] mb-2">
              Mobile
            </label>
            <input
              id="cw-contact-mobile"
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full rounded-full border border-transparent bg-white px-4 py-3 text-sm text-gray-800 focus:border-[#317AE7] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cw-contact-message" className="block text-xs font-bold text-[#1D2939] mb-2">
              Message
            </label>
            <textarea
              id="cw-contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-2xl border border-transparent bg-white px-4 py-3 text-sm text-gray-800 focus:border-[#317AE7] focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          {submitted && (
            <div className="rounded-lg bg-blue-50 border border-blue-200 px-3.5 py-2.5 text-xs text-blue-900">
              Thank you, {name}. Your enquiry passed validation. (Live form delivery requires
              configuring the Graphy/email submission endpoint.)
            </div>
          )}

          <div className="pt-2 text-center">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-[#317AE7] hover:bg-[#2466cc] px-10 py-3 text-sm font-semibold text-white transition-colors"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
