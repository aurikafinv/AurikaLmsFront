import React from "react";

/** Prev / page x of y / Next, below a list. */
const Pager = ({ page, pages, onPage }) =>
  pages > 1 ? (
    <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
      <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => onPage(page - 1)} disabled={page <= 1}>Prev</button>
      <span className="small text-muted">Page {page} of {pages}</span>
      <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => onPage(page + 1)} disabled={page >= pages}>Next</button>
    </div>
  ) : null;

export default Pager;
