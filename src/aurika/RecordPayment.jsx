import React, { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axiosInstance from "../request";
import { URL } from "../api";
import { serverMessage } from "../serverMessage";
import getPrivilegeList from "./PrivilegeList";
import { fmtDate, inr, today } from "./format";

const MODES = ["NEFT", "IMPS", "RTGS", "UPI", "NACH", "Cash", "Cheque", "Other"];
const KINDS = {
  payment: { label: "EMI payment", url: URL.PAYMENT_ADD, right: "paymentAdd" },
  foreclose: { label: "Foreclose the loan", url: URL.FORECLOSE, right: "loanClose" },
  settle: { label: "Settle for less", url: URL.SETTLE, right: "loanClose" },
};
const PARTS = [["charges", "Charges"], ["interest", "Interest"], ["principal", "Principal"]];

const Split = ({ title, sum }) => (
  <div className="col-md-4">
    <div className="border rounded p-3 h-100">
      <div className="text-muted small">{title}</div>
      <div className="fs-5 fw-semibold">{inr(sum.total)}</div>
      {PARTS.map(([key, name]) => <div className="d-flex justify-content-between small" key={key}><span>{name}</span><span>{inr(sum[key])}</span></div>)}
    </div>
  </div>
);

/** Money that already came in at the bank is entered here. The backend decides how it is used; this only shows it. */
const RecordPayment = () => {
  const [params, setParams] = useSearchParams();
  const loanId = params.get("loanId");
  const can = getPrivilegeList();
  const kinds = Object.keys(KINDS).filter((k) => can[KINDS[k].right]);
  const empty = { kind: kinds[0], amount: "", paymentDate: today(), reference: "", mode: "NEFT", advance: false, comment: "" };
  const [search, setSearch] = useState({ by: "loanId", value: loanId || "" });
  const [form, setForm] = useState(empty);
  const [due, setDue] = useState(null);
  const [split, setSplit] = useState(null);
  const [saved, setSaved] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (asked) => {
    setError("");
    try {
      setDue((await axiosInstance.get(URL.PAYMENT_DUE, { params: asked })).data);
    } catch (err) {
      setDue(null);
      setError(serverMessage(err, "The loan could not be read. Please try again."));
    }
  }, []);
  useEffect(() => {
    if (loanId) load({ loanId, date: form.paymentDate || undefined });
  }, [loanId, form.paymentDate, load]);

  const find = async (e) => {
    e.preventDefault();
    const value = search.value.trim();
    if (!value) return;
    setSaved(null);
    setSplit(null);
    setDue(null);
    setForm(empty);
    setError("");
    try {
      const { data } = await axiosInstance.get(URL.PAYMENT_DUE, { params: { [search.by]: value } });
      setDue(data);
      setParams({ loanId: String(data.loanId) });
    } catch (err) {
      setError(serverMessage(err, "The loan could not be read. Please try again."));
    }
  };
  const set = (name) => (e) => {
    setForm({ ...form, [name]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
    setSplit(null); // a check only counts for what was checked
    setSaved(null);
  };
  const body = () => ({
    loanId: due.loanId, amount: form.amount, paymentDate: form.paymentDate, reference: form.reference.trim(), mode: form.mode,
    advance: form.advance, comment: form.comment.trim() || null,
  });
  const send = async (url, then) => {
    setBusy(true);
    setError("");
    try {
      then((await axiosInstance.post(url, body())).data);
    } catch (err) {
      setError(serverMessage(err, "No answer came. Look at the loan's payments before you save it again."));
    } finally {
      setBusy(false);
    }
  };
  const submit = (e) => {
    e.preventDefault();
    if (busy) return;
    if (form.kind === "payment" && !split) {
      send(URL.PAYMENT_PREVIEW, setSplit);
      return;
    }
    const what = { payment: "Save this payment of", foreclose: "Close the loan with", settle: "Settle the loan and waive the rest, for" }[form.kind];
    if (!window.confirm(`${what} ${inr(form.amount)} on loan ${due.loanId}?`)) return;
    send(KINDS[form.kind].url, (data) => {
      setSaved(data);
      setSplit(null);
      setForm(empty);
      load({ loanId: due.loanId });
    });
  };

  const running = due?.status === 2;
  return (
    <>
      <h1 className="page-title mb-3">Record payment</h1>
      <div className="card mb-3"><div className="card-body">
        <form className="d-flex flex-wrap gap-2" onSubmit={find}>
          <select className="form-select form-select-sm w-auto" aria-label="Search by" value={search.by} onChange={(e) => setSearch({ ...search, by: e.target.value })}>
            <option value="loanId">Loan ID</option><option value="applicationId">Application ID</option>
          </select>
          <input id="pay-loan" className="form-control form-control-sm w-auto" aria-label="Loan or application" value={search.value}
                 onChange={(e) => setSearch({ ...search, value: e.target.value })} />
          <button type="submit" className="btn btn-sm btn-primary">Find loan</button>
        </form>
      </div></div>
      {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
      {saved && (
        <div className="alert alert-success py-2" role="status">
          {saved.message}: {inr(saved.charges)} to charges, {inr(saved.interest)} to interest, {inr(saved.principal)} to principal
          {saved.extra > 0 && <>, {inr(saved.extra)} kept as extra</>}. <Link to={`/LoanView?loanId=${saved.loanId}`}>Open the loan</Link>
        </div>
      )}
      {due && (
        <>
          <div className="card mb-3"><div className="card-body">
            <div className="mb-3 fw-semibold">Loan {due.loanId} · {due.borrowerName || "-"} · {due.applicationId || "-"} <span className="text-muted fw-normal">as on {fmtDate(due.date)}</span></div>
            <div className="row g-3">
              <Split title="Due" sum={due.due} />
              <Split title="Closes the loan" sum={due.closing} />
              <Split title="Everything, with interest to come" sum={due.outstanding} />
            </div>
          </div></div>
          {!running && <div className="alert alert-secondary py-2">This loan is not running, so no payment can be entered.</div>}
          {running && (
            <div className="card"><div className="card-body">
              <form className="row g-3" onSubmit={submit}>
                <div className="col-md-4">
                  <label className="form-label" htmlFor="pay-kind">What is it</label>
                  <select id="pay-kind" className="form-select" value={form.kind} onChange={set("kind")}>
                    {kinds.map((k) => <option key={k} value={k}>{KINDS[k].label}</option>)}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label" htmlFor="pay-amount">Amount received</label>
                  <input id="pay-amount" type="number" min="0.01" step="0.01" required className="form-control" value={form.amount} onChange={set("amount")} />
                </div>
                <div className="col-md-4">
                  <label className="form-label" htmlFor="pay-date">Received on</label>
                  <input id="pay-date" type="date" required max={today()} className="form-control" value={form.paymentDate} onChange={set("paymentDate")} />
                </div>
                <div className="col-md-4">
                  <label className="form-label" htmlFor="pay-ref">UTR or transaction ID</label>
                  <input id="pay-ref" required maxLength={120} className="form-control" value={form.reference} onChange={set("reference")} />
                </div>
                <div className="col-md-4">
                  <label className="form-label" htmlFor="pay-mode">Mode</label>
                  <select id="pay-mode" className="form-select" value={form.mode} onChange={set("mode")}>{MODES.map((m) => <option key={m}>{m}</option>)}</select>
                </div>
                <div className="col-md-4">
                  <label className="form-label" htmlFor="pay-comment">{form.kind === "settle" ? "Reason" : "Comment (optional)"}</label>
                  <input id="pay-comment" required={form.kind === "settle"} maxLength={1500} className="form-control" value={form.comment} onChange={set("comment")} />
                </div>
                {form.kind === "payment" && (
                  <div className="col-12 form-check ms-2">
                    <input id="pay-advance" type="checkbox" className="form-check-input" checked={form.advance} onChange={set("advance")} />
                    <label className="form-check-label" htmlFor="pay-advance">Use what is more than due for the next EMIs</label>
                  </div>
                )}
                {form.kind === "foreclose" && <p className="col-12 small text-muted mb-0">At least {inr(due.closing.total)} is needed. What is more is kept as extra and can be refunded.</p>}
                {form.kind === "settle" && <p className="col-12 small text-muted mb-0">At least the principal of {inr(due.closing.principal)}. Interest and charges that are not covered are waived for good.</p>}
                {split && (
                  <div className="col-12"><div className="alert alert-info py-2 mb-0" role="status">
                    {inr(split.charges)} to charges, {inr(split.interest)} to interest, {inr(split.principal)} to principal
                    {split.extra > 0 && <>, {inr(split.extra)} kept as extra</>}.{split.loanClosed && " This closes the loan."}
                  </div></div>
                )}
                <div className="col-12">
                  <button type="submit" className="btn btn-primary" disabled={busy}>
                    {busy ? "Please wait…" : form.kind !== "payment" ? KINDS[form.kind].label : split ? "Save payment" : "Check split"}
                  </button>
                </div>
              </form>
            </div></div>
          )}
        </>
      )}
    </>
  );
};

export default RecordPayment;
