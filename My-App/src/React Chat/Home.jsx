import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "./App";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const navigate = useNavigate();
  const bottomRef = useRef(null);
  const me = localStorage.getItem("userId");

  const loadMessages = async () => {
    const res = await fetch(`${API}/messages`);
    setMessages(await res.json());
  };

  useEffect(() => {
    loadMessages();
    const timer = setInterval(loadMessages, 2000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await fetch(`${API}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sender: me, text: text.trim(), time: Date.now() }),
    });
    setText("");
    loadMessages();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div>
      <h2>Home – Chat</h2>
      <p>Logged in as <b>{me}</b> <button onClick={logout}>Logout</button></p>

      <div style={{ height: 320, overflowY: "auto", border: "1px solid #ccc", padding: 8 }}>
        {messages.map((m) => (
          <div key={m.id} style={{
            margin: "6px 0", padding: "6px 10px", borderRadius: 8,
            background: m.sender === me ? "#d1e7ff" : "#eee",
            textAlign: m.sender === me ? "right" : "left",
          }}>
            <small>{m.sender}</small>
            <div>{m.text}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={sendMessage} style={{ display: "flex", gap: 6, marginTop: 8 }}>
        <input style={{ flex: 1, padding: 10 }} placeholder="Type a message" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}