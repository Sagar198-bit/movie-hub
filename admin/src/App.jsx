import { Login } from "./pages/login";
import { AddMovie } from "./pages/AddMovie";
import { Routes, Route } from "react-router-dom";
export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/admin/movies/new" element={<AddMovie />} />
      {/* <Route path="/admin-dashboard" element={ } /> */}
    </Routes>
  );
};
