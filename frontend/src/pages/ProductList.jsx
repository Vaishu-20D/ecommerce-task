import React, { useEffect, useState } from "react";
import API from "../api/axios";
import Pagination from "../components/Pagination";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const load = async (p = 1) => {
    const { data } = await API.get(`/seller/products?page=${p}&limit=6`);
    setProducts(data.products);
    setPage(data.page);
    setPages(data.pages);
  };

  const del = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await API.delete(`/seller/product/${id}`);
    load(page);
  };

  useEffect(() => {
    load(1);
  }, []);

  return (
    <div>
      <h2 className="title">My Products</h2>

      <div className="grid grid-2">
        {products.map((p) => (
          <div key={p._id} className="card">
            <h3>{p.productName}</h3>
            <p>{p.productDescription}</p>

            {p.brands.map((b, i) => (
              <div key={i} className="brand-item" style={{ marginTop: "10px" }}>
                <img src={b.image} alt={b.name} />
                <div>
                  <h4>{b.name}</h4>
                  <p>{b.detail}</p>
                  <strong>₹{b.price}</strong>
                </div>
              </div>
            ))}

            <button className="btn btn-danger" style={{ marginTop: "15px" }} onClick={() => del(p._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <Pagination page={page} pages={pages} onChange={load} />
    </div>
  );
}
