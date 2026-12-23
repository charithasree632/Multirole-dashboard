import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import NotFound from "./pages/NotFound";
import ProfilePage from "./pages/ProfilePage";
import UpdateProfilePage from "./pages/UpdateProfilePage";
import { useAuth } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import Navbar from "./pages/Navbar";

const App: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  // Show navbar on all pages except Home ("/")
  const showNavbar = location.pathname !== "/";

  return (
    <>
      {showNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/admin"
          element={
            user?.role === "admin" ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/user"
          element={
            user?.role === "user" ? (
              <UserDashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="/api/users/me" element={user ? <ProfilePage /> : <Navigate to="/login" replace />} />
        <Route path="/api/admin/users/:id" element={user ? <UpdateProfilePage /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;
