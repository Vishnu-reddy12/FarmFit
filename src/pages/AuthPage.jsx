import React, { useState } from "react";
import { landingPhotos } from "../config";
export default function AuthPage({
  mode,
  onSubmit,
  onNavigate,
  feedback,
  isError,
}) {
  const isRegister = mode === "register";
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(
      new FormData(event.currentTarget).entries(),
    );
    if (isRegister && data.password !== data.confirmPassword) {
      onSubmit(null, "Passwords do not match.");
      return;
    }
    setIsSubmitting(true);
    try {
      await onSubmit(data);
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <main className="auth-main shell">
      <section className="auth-visual">
        <img
          src={isRegister ? landingPhotos[0].src : landingPhotos[1].src}
          alt={
            isRegister ? "Sunlit farmland" : "A harvester working in a field"
          }
        />
        <div className="auth-visual-shade" />
        <div className="auth-visual-copy">
          <span className="landing-eyebrow">
            <i />
            FARMFIT · YOUR FARM COMPANION
          </span>
          <h1>
            {isRegister ? "Let’s grow together." : "Welcome back to your farm."}
          </h1>
          <p>
            {isRegister
              ? "Create your account to start planning your next growing season."
              : "Sign in to continue to your crop planner and farm resources."}
          </p>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-form-wrap">
          <span className="eyebrow">
            {isRegister ? "JOIN FARMFIT" : "YOUR FARMFIT ACCOUNT"}
          </span>
          <h2>{isRegister ? "Create account" : "Log in"}</h2>
          <p className="auth-intro">
            {isRegister
              ? "Enter a few basic details to get started."
              : "Use the same email and password you registered with."}
          </p>
          <form className="auth-form" onSubmit={submit}>
            {isRegister && (
              <label>
                Full name
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  maxLength="80"
                />
              </label>
            )}
            {isRegister && (
              <label>
                Mobile number
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit mobile number"
                  required
                />
              </label>
            )}
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                maxLength="254"
              />
            </label>
            <label>
              Password
              <input
                name="password"
                type="password"
                autoComplete={isRegister ? "new-password" : "current-password"}
                placeholder={
                  isRegister ? "At least 8 characters" : "Enter your password"
                }
                minLength="8"
                required
              />
            </label>
            {isRegister && (
              <label>
                Confirm password
                <input
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter your password again"
                  minLength="8"
                  required
                />
              </label>
            )}
            {feedback && (
              <p
                className={isError ? "auth-feedback error" : "auth-feedback"}
                role="status"
              >
                {feedback}
              </p>
            )}
            <button
              className="button primary auth-submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? isRegister
                  ? "Creating account..."
                  : "Logging in..."
                : isRegister
                  ? "Create account"
                  : "Log in"}{" "}
              <span aria-hidden="true">→</span>
            </button>
          </form>
          <p className="auth-switch">
            {isRegister ? "Already registered?" : "New to FarmFit?"}{" "}
            <button
              type="button"
              onClick={() => onNavigate(isRegister ? "login" : "register")}
            >
              {isRegister ? "Log in" : "Create an account"}
            </button>
          </p>
          <p className="demo-notice">
            Your account is saved in the FarmFit database and works across
            browser sessions.
          </p>
        </div>
      </section>
    </main>
  );
}
