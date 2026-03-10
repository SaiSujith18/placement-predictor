import React, { useState } from "react";
import "../styles/auth.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, password });
  };

  return (
    <main className="auth">
      <div className="auth__container">
        <h2 className="auth__title">Register</h2>

        <form className="auth__form" onSubmit={handleSubmit}>
          <label>Name</label>
          <input type="text" onChange={(e) => setName(e.target.value)} />

          <br /><br />

          <label>Email</label>
          <input type="email" onChange={(e) => setEmail(e.target.value)} />

          <br /><br />

          <label>Password</label>
          <input type="password" onChange={(e) => setPassword(e.target.value)} />

          <button type="submit">Register</button>
        </form>
      </div>
    </main>
  );
};

export default Register;