import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../request";
import { URL } from "../api";
import { serverMessage } from "../serverMessage";
import { rowsOf } from "../aurika/format";
import getPrivilegeList from "../aurika/PrivilegeList";

const PAN = /^[A-Z]{5}\d{4}[A-Z]$/;
const PHONE = /^[6-9]\d{9}$/;

/** One search box: a customer, loan or application ID, a phone number or a PAN. One match opens it; several are listed. */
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
    !customerDetailsView ? [] : rowsOf(await axiosInstance.get(URL.CUSTOMERS, { params })).map((c) => ({
      url: `/CustomerView?customerId=${c.customer_id}`,
      label: `Customer ${c.customer_id}: ${c.borrower_name || "-"}`,
    }));
  const loans = async (params) =>
    !loanDetailsView ? [] : rowsOf(await axiosInstance.get(URL.LOANS, { params })).map((l) => ({
      url: `/LoanView?loanId=${l.loan_id}`,
      label: `Loan ${l.loan_id}: ${l.borrower_name || "-"}`,
    }));

  const search = async (e) => {
    e.preventDefault();
    const v = q.trim().toUpperCase();
    if (!v || busy) return;
    setError("");
    setBusy(true);
    try {
      let found;
      if (PAN.test(v)) found = await customers({ panNumber: v });
      else if (PHONE.test(v)) found = await customers({ mobileNumber: v });
      else if (/^\d{1,15}$/.test(v)) found = (await Promise.all([customers({ customerId: v }), loans({ loanId: v })])).flat();
      else found = await loans({ applicationId: q.trim() });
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
        placeholder="Search: customer, loan or application ID, phone, PAN"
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
