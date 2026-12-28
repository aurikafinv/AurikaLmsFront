import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../request";
import { URL } from "../api";
import { serverMessage } from "../serverMessage";
import getPrivilegeList from "../aurika/PrivilegeList";

const PAN = /^[A-Z]{5}\d{4}[A-Z]$/;
const PHONE = /^[6-9]\d{9}$/;
const rows = (res) => (Array.isArray(res.data) ? res.data : []);

/** One search box: a customer ID, loan ID, phone number or PAN. One match opens it; several are listed. */
const GlobalSearch = () => {
  const navigate = useNavigate();
  const { customerDetailsView, loanDetailsView } = getPrivilegeList();
  const [q, setQ] = useState("");
  const [results, setResults] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!customerDetailsView && !loanDetailsView) return null;

  const go = (url) => {
    setResults(null);
    setQ("");
    navigate(url);
  };

  const customers = async (params) =>
    !customerDetailsView ? [] : rows(await axiosInstance.get(URL.GET_ALL, { params })).map((c) => ({
      url: `/CustomerView?customer_id=${c.customer_id}`,
      label: `Customer ${c.customer_id}: ${c.full_name || "-"}`,
    }));
  const loans = async (loanId) =>
    !loanDetailsView ? [] : rows(await axiosInstance.get(URL.LOAN_LIST, { params: { loanId } })).slice(0, 1).map((l) => ({
      url: `/LoanView?loanId=${l.loan_id}`,
      label: `Loan ${l.loan_id}: ${l.borrower_name || "-"}`,
    }));

  const search = async (e) => {
    e.preventDefault();
    const v = q.trim().toUpperCase();
    if (!v || busy) return;
    setError("");
    if (!PAN.test(v) && !/^\d+$/.test(v)) {
      setError("Enter a customer ID, loan ID, 10-digit phone number or PAN.");
      setResults([]);
      return;
    }
    setBusy(true);
    try {
      let found;
      if (PAN.test(v)) found = await customers({ pan_number: v });
      else if (PHONE.test(v)) found = await customers({ phone_number: v });
      else found = (await Promise.all([customers({ customer_id: v }), loans(v)])).flat();
      if (found.length === 1) go(found[0].url);
      else setResults(found);
    } catch (err) {
      setError(serverMessage(err, "The search did not work. Try again."));
      setResults([]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={search} className="me-2 position-relative" style={{ minWidth: 280 }} role="search">
      <input
        className="form-control form-control-sm"
        placeholder="Search: customer ID, loan ID, phone, PAN"
        aria-label="Search customers and loans"
        value={q}
        onChange={(e) => { setQ(e.target.value); setResults(null); }}
        disabled={busy}
      />
      {results && (
        <div className="position-absolute bg-white border rounded shadow-sm mt-1 w-100" style={{ zIndex: 1050 }}>
          {results.length === 0 ? (
            <div className="p-2 small text-muted">{error || `Nothing found for "${q}"`}</div>
          ) : (
            results.map((r) => (
              <button key={r.url} type="button" className="dropdown-item small py-2" onClick={() => go(r.url)}>{r.label}</button>
            ))
          )}
        </div>
      )}
    </form>
  );
};

export default GlobalSearch;
