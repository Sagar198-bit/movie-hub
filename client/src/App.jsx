import { Navigate, Route, Routes } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import RegisterPage from "./components/RegisterPage";
import LoginPage from "./components/LoginPage";
import { MovieDashboard } from "./components/MovieDashboard.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute.jsx";
import { AuthenticateUser } from "./components/ProtectedRoute/AuthRedirectRoute.jsx";
import { MovieDetails } from "./pages/movieDetails.jsx";
export function App() {
  return (
    <Routes>

      <Route element={<AuthenticateUser />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/movies" element={<MovieDashboard />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
      </Route>
    </Routes>
  );
}
