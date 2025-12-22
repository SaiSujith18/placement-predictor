import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Login.css";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setErr("");

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password
    );

    if (!found) {
      setErr("Invalid credentials. Please check your email or password.");
      return;
    }

    // ✅ Login success
    onLogin(found);
    localStorage.setItem("currentUser", JSON.stringify(found));
    navigate("/placement");
  };

  const handleDeleteAccount = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete your account? This cannot be undone."
      )
    ) {
      return;
    }

    try {
      // ✅ Backend delete
      const res = await fetch("http://127.0.0.1:5000/api/users/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert("Error deleting account: " + (data.error || "Unknown error"));
        return;
      }

      // ✅ Local delete
      let users = JSON.parse(localStorage.getItem("users") || "[]");
      users = users.filter(
        (u) => u.email.toLowerCase() !== email.toLowerCase()
      );

      localStorage.setItem("users", JSON.stringify(users));
      localStorage.removeItem("currentUser");

      alert("Account deleted successfully!");
      navigate("/register");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Server error while deleting account.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-title">Login</h2>

        <form className="login-form" onSubmit={handleSubmit}>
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

          {err && <div className="login-message error">{err}</div>}

          <button type="submit">Login</button>
        </form>

        <div className="login-link">
          Don’t have an account? <Link to="/register">Create one</Link>
        </div>

        {/* ✅ Delete Account Button */}
        <button className="delete-btn" onClick={handleDeleteAccount}>
          Delete Account
        </button>
      </div>
    </div>
  );
}
