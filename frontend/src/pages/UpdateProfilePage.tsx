import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const UpdateProfilePage: React.FC = () => {
  const { user, setUser } = useAuth();
  const [name, setName] = useState<string>(user?.name || "");
  const [email, setEmail] = useState<string>(user?.email || "");
  const navigate = useNavigate();

  const handleUpdate = async () => {
    try {
      const res = await api.put("/users/me", { name, email });
      setUser(res.data.user);
      toast.success("Profile updated successfully!");
      navigate(`/${res.data.user.role}`);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Profile not updated!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-100 shadow-md px-6 py-3 p-6 relative">
      <div className="flex flex-col items-center justify-center mt-10">
        <h2 className="text-2xl font-bold mb-4">Update Your Profile</h2>
        <div className="bg-white p-6 rounded shadow-md w-96 space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter new name"
            className="w-full px-4 py-2 border rounded"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter new email"
            className="w-full px-4 py-2 border rounded"
          />
          <button
            onClick={handleUpdate}
            className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfilePage;
