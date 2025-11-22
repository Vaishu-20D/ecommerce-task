import React, { useState } from "react";
import API from "../api/axios";

export default function CreateSeller() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    country: "",
    state: "",
    skills: "",
    password: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const skillsArr = form.skills.split(",").map((s) => s.trim());
      await API.post("/admin/seller", { ...form, skills: skillsArr });
      alert("Seller created successfully!");
      setForm({
        name: "",
        email: "",
        mobile: "",
        country: "",
        state: "",
        skills: "",
        password: "",
      });
    } catch {
      alert("Error creating seller");
    }
  };

  return (
    <div className="card" style={{ maxWidth: "550px", margin: "40px auto" }}>
      <h2 className="title">Create Seller</h2>

      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <input placeholder="Mobile" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />

        <input placeholder="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />

        <input placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />

        <input placeholder="Skills (comma separated)" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />

        <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <button className="btn btn-success">Create Seller</button>
      </form>
    </div>
  );
}
