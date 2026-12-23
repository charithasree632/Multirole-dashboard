import React, { useEffect, useState } from "react";
import api from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

// Define User type (match your backend structure)
interface UserType {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin" | string; // add other roles if needed
}

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [users, setUsers] = useState<UserType[]>([]);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const res = await api.get<UserType[]>("/admin/users");
      setUsers(res.data);
    } catch (err) {
      toast.error("Failed to fetch users.");
    }
  };

  const handleRoleChange = async (id: string, role: string) => {
    try {
      await api.put(`/admin/users/${id}`, { role });
      toast.success("Role updated successfully!");
      fetchUsers();
    } catch (err) {
      toast.error("Error updating role.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success("User deleted successfully!");
      fetchUsers();
    } catch (err) {
      toast.error("Error deleting user.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-6 bg-gradient-to-br from-blue-100 via-white to-blue-100 shadow-md px-6 py-3">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Welcome, {user?.name || "Admin"}</h2>
      </div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>
      </div>

      {/* Table */}
      <table className="w-full border text-left">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Role</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td className="p-2">{u.name}</td>
              <td className="p-2">{u.email}</td>
              <td className="p-2">{u.role}</td>
              <td className="p-2 space-x-2">
                <select
                  value={u.role}
                  onChange={(e) => handleRoleChange(u._id, e.target.value)}
                  className="p-1 border"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
                <button
                  onClick={() => handleDelete(u._id)}
                  className="bg-red-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
