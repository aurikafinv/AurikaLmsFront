import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreditUnderwriting = () => {
  const navigate = useNavigate();
  const [ids, setIds] = useState({ customerId: "", loanId: "" });
  const [error, setError] = useState("");

  const set = (e) => { setError(""); setIds({ ...ids, [e.target.name]: e.target.value.trim() }); };
  const query = () => new URLSearchParams(Object.entries(ids).filter(([, v]) => v)).toString();

  const runRules = (e) => {
    e.preventDefault();
    if (!ids.customerId || !ids.loanId) { setError("Enter both the customer ID and the loan ID."); return; }
    navigate(`/RuleEngine?${query()}`);
  };

  return (
    <div>
      <h1 className="page-title mb-3">Credit underwriting</h1>
      <div className="card mb-3"><div className="card-body">
        <h6 className="section-label">Check one loan</h6>
        <form className="row g-3 align-items-end" onSubmit={runRules}>
          <div className="col-md-3">
            <label className="form-label" htmlFor="cu-customer">Customer ID</label>
            <input id="cu-customer" type="number" name="customerId" className="form-control" value={ids.customerId} onChange={set} />
          </div>
          <div className="col-md-3">
            <label className="form-label" htmlFor="cu-loan">Loan ID</label>
            <input id="cu-loan" type="number" name="loanId" className="form-control" value={ids.loanId} onChange={set} />
          </div>
          <div className="col-md-6 d-flex flex-wrap gap-2">
            <button type="submit" className="btn btn-primary"><i className="bi bi-shield-check me-1"></i>Open rule engine</button>
            <button type="button" className="btn btn-outline-primary" onClick={() => navigate(`/SoftApprovalList${query() ? `?${query()}` : ""}`)}>Soft approvals</button>
          </div>
        </form>
        {error && <div className="text-danger small mt-2" role="alert">{error}</div>}
      </div></div>
      <div className="card"><div className="card-body d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h6 className="section-label mb-1">BRE rules</h6>
          <div className="text-muted">The lending rules that every application is checked against.</div>
        </div>
        <button type="button" className="btn btn-outline-primary" onClick={() => navigate("/BreRulesList")}>See the rules</button>
      </div></div>
    </div>
  );
};

export default CreditUnderwriting;
