import React from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const UserDashboard: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-100 px-6 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
          Welcome, {user?.name || "User"}!
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2 text-blue-600">Your Info</h3>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Role:</strong> {user?.role}</p>
          </div>

          <div className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-4 text-blue-600">Actions</h3>
            <div className="space-y-2">
             <Link
  to={`/api/admin/users/${user?._id}`} // Replace with the real ID variable
  className="block w-full text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
>
  Update Profile
</Link>

              <button
                onClick={logout}
                className="block w-full text-center bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
