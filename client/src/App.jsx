import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Catalog from "./components/Catalog";
import LandingPage from "./components/LandingPage";
import Logo from "./components/Logo";
import RegisterPage from "./components/RegisterPage";
import { apiRequest } from "./services/api";

export function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let active = true;
    apiRequest("/auth/me")
      .then((result) => { if (active) setUser(result.data); })
      .catch((error) => {
        if (active && error.status !== 401) {
          console.error("Could not check the current session:", error);
        }
      })
      .finally(() => { if (active) setCheckingSession(false); });
    return () => { active = false; };
  }, []);

  async function handleLogout() {
    try {
      await apiRequest("/auth/logout", { method: "POST" });
      setUser(null);
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Could not sign out:", error);
    }
  }

  if (checkingSession) {
    return (
      <main className="loading-screen">
        <Logo />
        <span className="loading-indicator" />
      </main>
    );
  }

  if (user) return <Catalog user={user} onLogout={handleLogout} />;

  return (
    <Routes>
      <Route
        path="/"
        element={<LandingPage />}
      />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
