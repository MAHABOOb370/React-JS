import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "./App";

export default function Login() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `${API}/users?userId=${encodeURIComponent(userId)}&password=${encodeURIComponent(password)}`
      );
      const users = await res.json();
      if (users.length === 0) return setError("Invalid user ID or password");

      localStorage.setItem("userId", users[0].userId);
      localStorage.setItem("token", users[0].token);
      navigate("/home");
    } catch {
      setError("Server not running. Start json-server first.");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input style={inp} placeholder="User ID (user1)" value={userId} onChange={(e) => setUserId(e.target.value)} />
      <input style={inp} type="password" placeholder="Password (1234)" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button style={inp} type="submit">Login</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

const inp = { display: "block", width: "100%", padding: 10, margin: "6px 0", boxSizing: "border-box" };