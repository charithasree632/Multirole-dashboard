import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-100 shadow-md px-6 py-3 p-6">
      {/* Profile Content */}
      <div className="flex flex-col items-center justify-center">
        <h2 className="text-4xl font-bold mb-6">Your Profile</h2>
        <div className="bg-gray-100 p-8 rounded shadow-lg w-96 text-lg space-y-4">
          <p>
            <strong className="text-gray-700">Name:</strong>{" "}
            <span className="text-xl">{user?.name}</span>
          </p>
          <p>
            <strong className="text-gray-700">Email:</strong>{" "}
            <span className="text-xl">{user?.email}</span>
          </p>
          <p>
            <strong className="text-gray-700">Role:</strong>{" "}
            <span className="text-xl capitalize">{user?.role}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
