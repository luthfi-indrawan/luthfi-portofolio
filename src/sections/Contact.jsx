import React, { useState } from "react";
import { useTheme } from "../App.jsx";
import useScrollAnimation from "../hooks/useScrollAnimation.js";
import emailjs from "@emailjs/browser";

const subjects = [
  { value: "", label: "Select a subject..." },
  { value: "collaboration", label: "Collaboration" },
  { value: "job", label: "Job Opportunity" },
  { value: "hi", label: "Just Saying Hi!" },
  { value: "other", label: "Other" },
];

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/luthfi-indrawan",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/luthfi-indrawan-406044419",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://instagram.com/luthfi_indrawan",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "Email",
    url: "mailto:luthfiindrawan218@gmail.com",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

export default function Contact() {
  const { darkMode } = useTheme();
  const [sectionRef, isVisible] = useScrollAnimation(0.1);
  const [formState, setFormState] = useState("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.subject) newErrors.subject = "Please select a subject";
    if (!formData.message.trim() && formData.subject !== "hi") {
      newErrors.message = "Message is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Ganti handleSubmit jadi ini:
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setFormState("submitting");

    try {
      await emailjs.send(
        "service_tpabbup", // dari EmailJS dashboard
        "template_qrxq5mp", // dari EmailJS dashboard
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "MIsxIZOWnRxYz4P85", // dari EmailJS dashboard
      );
      setFormState("success");
    } catch (error) {
      console.error("Email failed:", error);
      setFormState("idle");
      alert("Failed to send. Please try again.");
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`relative py-24 md:py-32 px-6 ${darkMode ? "bg-dark-bg" : "bg-light-bg"}`}
    >
      <div className="max-w-[1200px] mx-auto">
        <div
          className="mb-12"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <span
            className={`font-pixel text-xs tracking-widest mb-4 block ${darkMode ? "text-dark-accent" : "text-light-accent"}`}
          >
            ◢ CONTACT ◣
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Let us Connect
          </h2>
          <p
            className={`font-body max-w-xl ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
          >
            Have a project in mind or just want to say hi? I would love to hear
            from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div
            className="lg:col-span-3"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.1s",
            }}
          >
            {formState === "success" ? (
              <div
                className={`text-center py-16 rounded-lg border ${darkMode ? "bg-dark-card border-dark-accent2" : "bg-light-card border-light-accent3"}`}
              >
                <div className="font-pixel text-4xl mb-4">🎉</div>
                <h3
                  className={`font-display font-bold text-xl mb-2 ${darkMode ? "text-dark-text" : "text-light-text"}`}
                >
                  Message Sent!
                </h3>
                <p
                  className={`font-body text-sm ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                >
                  Thanks for reaching out. I will get back to you soon!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  name="_gotcha"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className={`block font-pixel text-[10px] mb-2 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                    >
                      NAME
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={`w-full px-4 py-3 rounded border-2 text-sm outline-none transition-all duration-200 ${errors.name ? "border-red-500" : darkMode ? "bg-dark-card border-dark-border text-dark-text focus:border-dark-accent" : "bg-light-card border-light-border text-light-text focus:border-light-accent"}`}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label
                      className={`block font-pixel text-[10px] mb-2 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                    >
                      EMAIL
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={`w-full px-4 py-3 rounded border-2 text-sm outline-none transition-all duration-200 ${errors.email ? "border-red-500" : darkMode ? "bg-dark-card border-dark-border text-dark-text focus:border-dark-accent" : "bg-light-card border-light-border text-light-text focus:border-light-accent"}`}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    className={`block font-pixel text-[10px] mb-2 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                  >
                    SUBJECT
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className={`w-full px-4 py-3 rounded border-2 text-sm outline-none transition-all duration-200 ${errors.subject ? "border-red-500" : darkMode ? "bg-dark-card border-dark-border text-dark-text focus:border-dark-accent" : "bg-light-card border-light-border text-light-text focus:border-light-accent"}`}
                  >
                    {subjects.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    className={`block font-pixel text-[10px] mb-2 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                  >
                    MESSAGE
                  </label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className={`w-full px-4 py-3 rounded border-2 text-sm outline-none resize-none transition-all duration-200 ${errors.message ? "border-red-500" : darkMode ? "bg-dark-card border-dark-border text-dark-text focus:border-dark-accent" : "bg-light-card border-light-border text-light-text focus:border-light-accent"}`}
                    placeholder={
                      formData.subject === "hi"
                        ? "Say anything! (optional)"
                        : "Tell me about your project..."
                    }
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={formState === "submitting"}
                  className={`w-full py-3.5 font-pixel text-xs rounded transition-all duration-150 flex items-center justify-center gap-2 ${darkMode ? "bg-dark-accent text-dark-bg hover:bg-cyan-300" : "bg-light-accent text-white hover:bg-orange-700"} disabled:opacity-50`}
                  style={{
                    boxShadow: darkMode ? "0 4px 0 #0891b2" : "0 4px 0 #9a3412",
                  }}
                >
                  {formState === "submitting" ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      SENDING...
                    </>
                  ) : (
                    <>
                      SEND MESSAGE
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <div
            className="lg:col-span-2"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.2s",
            }}
          >
            <div
              className={`p-5 rounded-lg border mb-6 ${darkMode ? "bg-dark-card border-dark-border" : "bg-light-card border-light-border"}`}
            >
              <span
                className={`font-pixel text-[10px] block mb-3 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
              >
                STATUS
              </span>
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span
                  className={`font-display font-medium ${darkMode ? "text-dark-text" : "text-light-text"}`}
                >
                  Open for Work
                </span>
              </div>
              <p
                className={`text-sm mt-2 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
              >
                Currently available for freelance projects and collaborations.
              </p>
            </div>

            <div
              className={`p-5 rounded-lg border ${darkMode ? "bg-dark-card border-dark-border" : "bg-light-card border-light-border"}`}
            >
              <span
                className={`font-pixel text-[10px] block mb-4 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
              >
                FIND ME ON
              </span>
              <div className="space-y-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-3 rounded border transition-all duration-200 group ${darkMode ? "border-dark-border hover:border-dark-accent hover:bg-dark-tertiary/30" : "border-light-border hover:border-light-accent hover:bg-light-tertiary/30"}`}
                  >
                    <span
                      className={`transition-colors duration-200 ${darkMode ? "text-dark-muted group-hover:text-dark-accent" : "text-light-muted group-hover:text-light-accent"}`}
                    >
                      {link.icon}
                    </span>
                    <span
                      className={`font-medium text-sm ${darkMode ? "text-dark-text" : "text-light-text"}`}
                    >
                      {link.name}
                    </span>
                    <svg
                      className={`w-4 h-4 ml-auto transition-all duration-200 group-hover:translate-x-1 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
