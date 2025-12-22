import React, { useState } from "react";
import "../styles/Register.css";

export default function Register({ onRegister }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErr("");
    setMsg("");

    if (!name || !email || !password) {
      setErr("Fill all fields.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      setErr("Email already registered. Try logging in.");
      return;
    }

    const user = { id: Date.now(), name, email, password };
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    setMsg("Registered! Logging in...");
    onRegister(user); // auto-login
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h2 className="register-title">Register</h2>

        <form className="register-form" onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {err && <div className="register-message error">{err}</div>}
          {msg && <div className="register-message success">{msg}</div>}

          <button type="submit">Create Account</button>
        </form>

        <div className="register-link">
          Already have an account? <a href="/login">Login</a>
        </div>
      </div>
    </div>
  );
}
