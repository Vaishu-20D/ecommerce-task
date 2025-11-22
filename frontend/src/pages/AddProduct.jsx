import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [brands, setBrands] = useState([{ name: "", detail: "", price: "" }]);
  const [files, setFiles] = useState([]);
  const nav = useNavigate();

  const addBrand = () => {
    setBrands([...brands, { name: "", detail: "", price: "" }]);
  };

  const onBrandChange = (index, key, value) => {
    const temp = [...brands];
    temp[index][key] = value;
    setBrands(temp);
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      const fd = new FormData();
      fd.append("productName", productName);
      fd.append("productDescription", productDescription);

      const brandData = brands.map((b, i) => ({
        name: b.name,
        detail: b.detail,
        price: Number(b.price),
        imageIndex: i,
      }));

      fd.append("brands", JSON.stringify(brandData));

      files.forEach((f) => fd.append("brandImages", f));

      await API.post("/seller/product", fd);

      alert("Product added successfully!");
      nav("/seller/products");
    } catch {
      alert("Error adding product");
    }
  };

  return (
    <div className="card" style={{ maxWidth: "650px", margin: "40px auto" }}>
      <h2 className="title">Add Product</h2>

      <form onSubmit={submit}>
        <input placeholder="Product Name" value={productName} onChange={(e) => setProductName(e.target.value)} />

        <textarea placeholder="Product Description" value={productDescription} onChange={(e) => setProductDescription(e.target.value)} />

        <div>
          <h3 style={{ marginBottom: "10px", fontWeight: "600" }}>Brands</h3>

          {brands.map((b, i) => (
            <div key={i} className="brand-item">
              <div style={{ width: "100%" }}>
                <input placeholder="Brand Name" value={b.name} onChange={(e) => onBrandChange(i, "name", e.target.value)} />
                <input placeholder="Brand Detail" value={b.detail} onChange={(e) => onBrandChange(i, "detail", e.target.value)} />
                <input placeholder="Price" value={b.price} onChange={(e) => onBrandChange(i, "price", e.target.value)} />
              </div>
            </div>
          ))}

          <button type="button" className="btn btn-primary" onClick={addBrand} style={{ marginTop: "10px" }}>
            + Add Brand
          </button>
        </div>

        <label>Upload Brand Images (order must match brands)</label>
        <input type="file" multiple onChange={(e) => setFiles([...e.target.files])} />

        <button className="btn btn-success" style={{ marginTop: "10px" }}>
          Add Product
        </button>
      </form>
    </div>
  );
}
