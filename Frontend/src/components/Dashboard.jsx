import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi"; // logout icon

const Dashboard = () => {
  const [message, setMessage] = useState("Loading...");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("You must log in first.");
        navigate("/login");
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMessage(res.data.message);
      } catch (err) {
        console.error("Dashboard fetch error:", err.response);

        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          setMessage("Session expired. Redirecting to login...");
          setTimeout(() => navigate("/login"), 1500);
        } else {
          setMessage("Something went wrong. Please try again.");
        }
      }
    };

    fetchDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-300 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md text-center transform transition-all duration-500 hover:scale-105">
        <h2 className="text-4xl font-bold mb-6 text-purple-700 animate-pulse">
          Dashboard
        </h2>
        <p className="mb-8 text-gray-700 text-lg">{message}</p>

        {/* Centered logout button */}
        <div className="flex justify-center">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-transform duration-300 transform hover:scale-105 mx-auto"
          >
            <FiLogOut size={20} /> Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
