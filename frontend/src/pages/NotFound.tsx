import React from "react";
import { Link } from "react-router-dom";

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center flex-col bg-gray-100">
      <h1 className="text-5xl font-bold mb-4">404</h1>
      <p className="mb-4">Page Not Found</p>
      <Link to="/" className="bg-blue-500 text-white px-4 py-2 rounded">
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
