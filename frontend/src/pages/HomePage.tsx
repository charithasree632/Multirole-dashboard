import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-100 text-center p-4">
      <h1 className="text-6xl font-bold text-blue-800 mb-4">
        Welcome to Multi-Role Dashboard
      </h1>
      <p className="text-2xl text-gray-700 mb-8">
        Register to get started or login to access your dashboard
      </p>

      <div className="flex space-x-4">
        <button
          onClick={() => navigate("/register")}
          className="px-6 text-lg py-3 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Register
        </button>
        <button
          onClick={() => navigate("/login")}
          className="px-6 py-3 text-lg bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default HomePage;
