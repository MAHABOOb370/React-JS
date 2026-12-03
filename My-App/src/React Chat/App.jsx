import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Home from "./Home";

export const API = "http://localhost:3001";

function ProtectedRoute({ children }) {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");
    if (!userId || !token) return setStatus("denied");

    fetch(`${API}/users?userId=${userId}&token=${token}`)
      .then((r) => r.json())
      .then((u) => setStatus(u.length ? "ok" : "denied"))
      .catch(() => setStatus("denied"));
  }, []);

  if (status === "checking") return <p>Loading...</p>;
  if (status === "denied") {
    localStorage.clear();
    return <Navigate to="/" replace />;
  }
  return children;
}

export default function App() {
  return (
    <div style={{ maxWidth: 480, margin: "20px auto", padding: "0 12px", fontFamily: "sans-serif" }}>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}