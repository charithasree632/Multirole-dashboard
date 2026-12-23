import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaUserCircle } from "react-icons/fa";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = (): void => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-br from-blue-100 via-white to-blue-100 shadow-md px-6 py-3 flex justify-between items-center">
      {/* Left Side - Brand */}
      <h1 className="text-3xl font-bold text-blue-600 tracking-tight">
        Multi-Role-Dashboard
      </h1>

      {/* Right Side - Navigation Buttons */}
      <div className="flex gap-4 items-center">
        <NavLink
          to="/"
          className="px-4 py-2 rounded-md font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200"
        >
          Home
        </NavLink>

        <div
          onClick={() => navigate("/api/users/me")}
          className="cursor-pointer text-center hover:opacity-80"
        >
          <FaUserCircle size={40} className="mx-auto text-gray-700" />
          <div className="text-bg">{user?.name || ""}</div>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md font-medium transition duration-200"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
