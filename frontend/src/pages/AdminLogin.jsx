import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("admin@codetentacles.com");
  const [password, setPassword] = useState("admin123");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/admin/login", { email, password });
      localStorage.setItem("token", data.token);
      alert("Admin Logged In!");
      navigate("/admin/sellers");
    } catch {
      alert("Invalid Admin Credentials");
    }
  };

  return (
    <div className="card" style={{ maxWidth: "450px", margin: "40px auto" }}>
      <h2 className="title">Admin Login</h2>
      <form onSubmit={submit}>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
