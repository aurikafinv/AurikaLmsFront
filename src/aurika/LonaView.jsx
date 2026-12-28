import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosInstance from "../request";
import { URL } from "../api";
import { refusalIn, serverMessage } from "../serverMessage";
import getPrivilegeList from "./PrivilegeList";
import { fmtDate, inr, rowsOf } from "./format";
import { loanLabel, statusChoices } from "./loanStatus";

const EMI_COLOR = { paid: "bg-success", overdue: "bg-danger", pending: "bg-warning" };
// Some old rows carry the year as 0025.
const emiDate = (d) => fmtDate(d ? String(d).replace(/^00(\d{2})-/, "20$1-") : d);
const sum = (rows, key) => (rows.length ? inr(rows.reduce((t, e) => t + Number(e[key] || 0), 0)) : "-");

const Facts = ({ items }) => (
  <dl className="row g-0 mb-0">
    {items.map(([label, value]) => (
      <div key={label} className="col-12 col-lg-6 d-flex justify-content-between gap-3 py-2 px-lg-3 border-bottom">
        <dt className="fw-normal text-muted">{label}</dt>
        <dd className="mb-0 fw-semibold text-end text-break">{value ?? "-"}</dd>
      </div>
    ))}
  </dl>
);

const LoanView = () => {
  const [query] = useSearchParams();
  const loanId = query.get("loanId");
  const canEdit = getPrivilegeList().statusEdit;

  const [tab, setTab] = useState("emis");
  const [loan, setLoan] = useState(null);
  const [emis, setEmis] = useState([]);
  const [error, setError] = useState("");
  const [emiError, setEmiError] = useState("");
  const [status, setStatus] = useState("");
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    if (!loanId) { setError("No loan ID in the address. Open the loan from the loan list."); return; }
    setError("");
    setEmiError("");
    try {
      const row = rowsOf(await axiosInstance.get(URL.LOAN_LIST, { params: { loanId } }))[0];
      if (!row) { setLoan(null); setError(`Loan ${loanId} was not found.`); return; }
      setLoan(row);
      try {
        setEmis(rowsOf(await axiosInstance.get(URL.GET_ALL_EMI, { params: { customerId: row.customer_id, loanId: row.loan_id } })));
      } catch (e) {
        setEmis([]);
        setEmiError(serverMessage(e, "The EMI schedule could not be read."));
      }
    } catch (e) {
      setLoan(null);
      setError(serverMessage(e, "The loan could not be read. Please try again."));
    }
  }, [loanId]);

  useEffect(() => { setLoan(null); setEmis([]); setStatus(""); setComment(""); load(); }, [load]);

  const save = async () => {
    if (saving) return;
    if (!status) { toast.error("Choose the new status."); return; }
    if (!comment.trim()) { toast.error("Please write a comment."); return; }
    if (status === "1" && !window.confirm(`Approve loan ${loan.loan_id} for ${inr(loan.loan_amount)}? This makes the EMI schedule and sends the loan for payout.`)) return;
    setSaving(true);
    try {
      const { data } = await axiosInstance.post(URL.ALL_STATUS_CHANGE, {
        customer_id: loan.customer_id,
        loan_id: loan.loan_id,
        comment: comment.trim(),
        comment_by: Number(localStorage.getItem("userId")),
        loan_status: Number(status),
      });
      const refused = refusalIn(data); // the backend answers 200 for these too
      if (refused) toast.error(refused);
      else {
        toast.success(data?.message || "Status updated");
        setStatus("");
        setComment("");
      }
      await load();
    } catch (e) {
      toast.error(serverMessage(e, "The status could not be changed."));
    } finally {
      setSaving(false);
    }
  };

  if (error) return <div className="alert alert-warning">{error}</div>;
  if (!loan) return <div className="text-center text-muted mt-5">Loading loan details…</div>;

  const label = loanLabel(loan);
  const badge = <span className={`badge ${label.color}`}>{label.text}</span>;
  const live = emis.filter((e) => !/^cancell?ed$/i.test(e.emi_status || ""));
  const paid = live.filter((e) => /^paid$/i.test(e.emi_status || "")).length;
  const tabs = [["emis", "EMI schedule"], ["summary", "Loan summary"], ...(canEdit ? [["status", "Status"]] : [])];
  const choices = statusChoices(loan.status_id);

  return (
    <div>
      <h1 className="page-title mb-3">Loan details</h1>

      <div className="card mb-3"><div className="card-body py-3">
        <div className="d-flex flex-wrap" style={{ columnGap: 32, rowGap: 8 }}>
          {[["Loan ID", loan.loan_id],
            ["Customer", <a href={`#/CustomerView?customer_id=${loan.customer_id}`}>{loan.borrower_name || loan.customer_id}</a>],
            ["Loan amount", inr(loan.loan_amount)],
            ["Disbursed on", fmtDate(loan.disbursed_date)],
            ["EMIs paid", live.length ? `${paid} of ${live.length}` : "-"],
            ["Status", badge]].map(([name, value]) => (
            <div key={name}><div className="text-muted small">{name}</div><div className="fw-semibold text-break">{value}</div></div>
          ))}
        </div>
      </div></div>

      <ul className="nav nav-tabs" role="tablist">
        {tabs.map(([key, text]) => (
          <li className="nav-item" key={key} role="presentation">
            <button type="button" role="tab" aria-selected={tab === key} className={`nav-link ${tab === key ? "active" : ""}`} onClick={() => setTab(key)}>{text}</button>
          </li>
        ))}
      </ul>

      <div className="card"><div className="card-body">
        {tab === "emis" && (emiError ? <div className="alert alert-warning mb-0">{emiError}</div>
          : !emis.length ? <p className="text-muted mb-0">No EMI schedule yet. It is made when the loan is approved.</p> : (
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead><tr><th>EMI</th><th>Due date</th><th className="text-end">EMI amount</th><th className="text-end">Interest in EMI</th><th>Status</th>
                  <th className="text-end">Principal left</th><th className="text-end">Interest left</th><th className="text-end">Left to pay</th></tr></thead>
                <tbody>
                  {emis.map((e, i) => (
                    <tr key={e.id ?? i}>
                      <td>{e.emi_number}</td>
                      <td className="text-nowrap">{emiDate(e.emi_date)}</td>
                      <td className="text-end">{inr(e.full_emi_amount)}</td>
                      <td className="text-end">{inr(e.full_tenure_intrest)}</td>
                      <td>
                        <span className={`badge ${EMI_COLOR[(e.emi_status || "").toLowerCase()] || "bg-secondary"}`}>{e.emi_status || "-"}</span>
                        {Number(e.dpd) > 0 && /overdue/i.test(e.emi_status || "") && <span className="text-danger small ms-1">{e.dpd} days late</span>}
                      </td>
                      <td className="text-end">{inr(e.outstanding_principal)}</td>
                      <td className="text-end">{inr(e.outstanding_interest)}</td>
                      <td className="text-end fw-semibold">{inr(e.outstanding_amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

        {tab === "summary" && (
          <Facts items={[
            ["Loan ID", loan.loan_id], ["Customer ID", loan.customer_id],
            ["Loan amount", inr(loan.loan_amount)], ["Disbursed amount", inr(loan.disbursed_amount)],
            ["Interest rate", loan.roi == null ? "-" : `${loan.roi}% ${loan.roi_type_name || ""}`], ["Tenure", loan.tenure == null ? "-" : `${loan.tenure} days`],
            ["Number of EMIs", loan.number_of_emi], ["Repayment", loan.repayment_type_name],
            ["Total to repay", sum(live, "full_emi_amount")], ["Left to pay", sum(live, "outstanding_amount")],
            ["Disbursed on", fmtDate(loan.disbursed_date)], ["Status", badge],
          ]} />
        )}

        {tab === "status" && canEdit && (
          <div style={{ maxWidth: 560 }}>
            <p>Current status: {badge}</p>
            <label className="form-label" htmlFor="loan-status">New status</label>
            <select id="loan-status" className="form-select mb-3" value={status} onChange={(e) => setStatus(e.target.value)} disabled={saving}>
              <option value="">Select</option>
              {choices.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            <label className="form-label" htmlFor="loan-comment">Comment</label>
            <textarea id="loan-comment" className="form-control mb-3" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} disabled={saving} />
            <button type="button" className="btn btn-primary" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save status"}</button>
          </div>
        )}
      </div></div>
      <ToastContainer />
    </div>
  );
};

export default LoanView;
