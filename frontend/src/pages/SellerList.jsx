import React, { useEffect, useState } from "react";
import API from "../api/axios";
import Pagination from "../components/Pagination";

export default function SellerList() {
  const [sellers, setSellers] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchData = async (p = 1) => {
    const { data } = await API.get(`/admin/sellers?page=${p}&limit=6`);
    setSellers(data.sellers);
    setPage(data.page);
    setPages(data.pages);
  };

  useEffect(() => {
    fetchData(1);
  }, []);

  return (
    <div>
      <h2 className="title">Seller List</h2>

      <div className="grid grid-2">
        {sellers.map((s) => (
          <div key={s._id} className="card">
            <h3 style={{ fontWeight: "600" }}>{s.name}</h3>
            <p>{s.email}</p>
            <p>{s.mobile}</p>
            <p>
              {s.country}, {s.state}
            </p>
            <p>
              <strong>Skills:</strong> {s.skills?.join(", ")}
            </p>
          </div>
        ))}
      </div>

      <Pagination page={page} pages={pages} onChange={fetchData} />
    </div>
  );
}
