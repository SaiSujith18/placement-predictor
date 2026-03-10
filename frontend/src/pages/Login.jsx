import React, { useState } from "react";
import "../styles/auth.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <main className="auth">
      <div className="auth__container">
        <h2 className="auth__title">Login</h2>

        <form className="auth__form" onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" onChange={(e) => setEmail(e.target.value)} />

          <br /><br />

          <label>Password</label>
          <input type="password" onChange={(e) => setPassword(e.target.value)} />

          <button type="submit">Login</button>
        </form>
      </div>
    </main>
  );
};

export default Login;