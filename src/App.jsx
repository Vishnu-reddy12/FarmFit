import React, { useEffect, useState } from "react";
import { getCurrentUser, loginUser, logoutUser, registerUser } from "./auth";
import SiteHeader from "./components/SiteHeader";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import CropPlanner from "./pages/CropPlanner";
export default function App() {
  const [page, setPage] = useState("home");
  const [signedInUser, setSignedInUser] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [isError, setIsError] = useState(false);
  const [authServiceError, setAuthServiceError] = useState("");

  useEffect(() => {
    let active = true;
    getCurrentUser()
      .then((user) => {
        if (!active || !user) return;
        setSignedInUser(user);
        setPage("planner");
      })
      .catch(() => {
        if (active) {
          setAuthServiceError(
            "Could not connect to the account service. Start the Django server and refresh.",
          );
        }
      });
    return () => {
      active = false;
    };
  }, []);

  function navigate(next) {
    if (["dashboard", "planner"].includes(next) && !signedInUser)
      next = "login";
    setPage(next);
    setFeedback("");
    setIsError(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function handleAuth(data, error) {
    if (error) {
      setFeedback(error);
      setIsError(true);
      return;
    }
    if (page === "register") {
      try {
        await registerUser(data);
        setAuthServiceError("");
      } catch (requestError) {
        setFeedback(requestError.message);
        setIsError(true);
        return;
      }
      setFeedback(
        "Registration complete. Please log in with your new credentials.",
      );
      setIsError(false);
      setPage("login");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    try {
      const user = await loginUser(data);
      setSignedInUser(user);
      setFeedback("");
      setIsError(false);
      setAuthServiceError("");
      setPage("planner");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (requestError) {
      setFeedback(requestError.message);
      setIsError(true);
    }
  }
  async function logout() {
    try {
      await logoutUser();
    } catch (requestError) {
      setAuthServiceError(requestError.message);
      return;
    }
    setSignedInUser(null);
    setAuthServiceError("");
    navigate("home");
  }
  const protectedPage = page === "planner" && signedInUser;
  return (
    <>
      <SiteHeader
        page={page}
        user={signedInUser}
        onNavigate={navigate}
        onLogout={logout}
      />
      {authServiceError && (
        <p className="auth-feedback error shell" role="alert">
          {authServiceError}
        </p>
      )}
      {page === "home" && <LandingPage onNavigate={navigate} />}
      {(page === "register" || page === "login") && (
        <AuthPage
          key={page}
          mode={page}
          onSubmit={handleAuth}
          onNavigate={navigate}
          feedback={feedback}
          isError={isError}
        />
      )}
      {page === "dashboard" && signedInUser && (
        <Dashboard user={signedInUser} onNavigate={navigate} />
      )}
      {protectedPage && <CropPlanner onLogout={logout} />}
      <footer className="site-footer shell">
        <strong>FarmFit</strong>
        <span>Grow with confidence.</span>
        <span>Market prices · Farm supplies · Crop planning</span>
      </footer>
    </>
  );
}
