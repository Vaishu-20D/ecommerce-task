import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-links">
        <Link to="/">Admin Login</Link>
        <Link to="/admin/create-seller">Create Seller</Link>
        <Link to="/admin/sellers">Sellers</Link>
        <Link to="/seller/login">Seller Login</Link>
        <Link to="/seller/add-product">Add Product</Link>
        <Link to="/seller/products">My Products</Link>
      </div>
    </nav>
  );
}
