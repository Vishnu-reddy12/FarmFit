import React, { useEffect, useState } from "react";
import Sprout from "./Sprout";
export default function SiteHeader({ page, user, onNavigate, onLogout }) {
  return (
    <header>
      <nav className="shell">
        <a
          href="#home"
          className="brand"
          onClick={(event) => {
            event.preventDefault();
            onNavigate(user ? "planner" : "home");
          }}
        >
          <span className="mark">
            <Sprout />
          </span>
          FarmFit
        </a>
        <div className="header-links" aria-label="Useful farming links">
          <a
            href="https://agmarknet.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Market Prices
          </a>
          <a
            href="https://www.agribegri.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Farm Store
          </a>
          <a
            href="https://pmkisan.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Schemes
          </a>
        </div>
        <div className="header-actions">
          {user ? (
            <>
              <button
                className="header-text-button"
                onClick={() => onNavigate("dashboard")}
              >
                Dashboard
              </button>
              <span className="welcome-name">
                Hi, {user.name.split(" ")[0]}
              </span>
              <button
                className="button secondary header-cta"
                type="button"
                onClick={onLogout}
              >
                Log out
              </button>
            </>
          ) : page === "home" ? (
            <>
              <button
                className="header-text-button"
                type="button"
                onClick={() => onNavigate("login")}
              >
                Log in
              </button>
              <button
                className="button primary header-cta"
                type="button"
                onClick={() => onNavigate("register")}
              >
                Register
              </button>
            </>
          ) : (
            <button
              className="header-text-button"
              type="button"
              onClick={() =>
                onNavigate(page === "login" ? "register" : "login")
              }
            >
              {page === "login" ? "Create account" : "Log in"}
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
