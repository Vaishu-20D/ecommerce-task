import React from "react";

export default function Pagination({ page, pages, onChange }) {
  const pageArray = [...Array(pages).keys()].map((n) => n + 1);

  return (
    <div className="pagination">
      {pageArray.map((p) => (
        <button
          key={p}
          className={`page-btn ${p === page ? "active" : ""}`}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
