import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function SellerLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/seller/login", { email, password });
      localStorage.setItem("token", data.token);
      alert("Seller Logged In!");
      nav("/seller/products");
    } catch {
      alert("Invalid seller credentials");
    }
  };

  return (
    <div className="card" style={{ maxWidth: "450px", margin: "40px auto" }}>
      <h2 className="title">Seller Login</h2>
      <form onSubmit={submit}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />

        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
