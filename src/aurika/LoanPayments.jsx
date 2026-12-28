import React, { useCallback, useEffect, useState } from "react";
import axiosInstance from "../request";
import { URL } from "../api";
import { download } from "../download";
import { serverMessage } from "../serverMessage";
import getPrivilegeList from "./PrivilegeList";
import { fmtDate, inr, today } from "./format";

const ACTIONS = {
  rollback: { title: "Roll back payment", url: URL.PAYMENT_ROLLBACK, button: "Roll back", needed: true,
    about: "For a payment that bounced or was entered by mistake. What it paid is owed again." },
  apply: { title: "Use the extra money", url: URL.PAYMENT_APPLY_EXTRA, button: "Use it",
    about: "The extra money pays the open EMIs, those to come too." },
  refund: { title: "Refund the extra money", url: URL.PAYMENT_REFUND_EXTRA, button: "Save refund", needed: true,
    about: "Send the money at the bank first. This only records it." },
};

/** The payments of a loan with what can be done to them, and its notes. onChange: the loan's money has changed. */
const LoanPayments = ({ loanId, running, version, onChange }) => {
  const [rows, setRows] = useState([]);
  const [notes, setNotes] = useState([]);
  const [open, setOpen] = useState(null); // { kind, row, comment, reference, date }
  const [note, setNote] = useState("");
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);
  const can = getPrivilegeList();

  const load = useCallback(async () => {
    try {
      const [payments, comments] = await Promise.all([
        axiosInstance.get(URL.PAYMENT_LIST, { params: { loanId } }), axiosInstance.get(URL.COMMENTS, { params: { loanId } })]);
      setRows(payments.data);
      setNotes(comments.data);
    } catch (err) {
      setMessage({ tone: "danger", text: serverMessage(err, "The payments could not be read. Please try again.") });
    }
  }, [loanId]);
  useEffect(() => { load(); }, [load, version]);

  const run = async (work) => {
    setBusy(true);
    setMessage(null);
    try {
      setMessage({ tone: "success", text: await work() });
    } catch (err) {
      setMessage({ tone: "danger", text: serverMessage(err, err.response ? "It did not work. Please try again." : err.message) });
    } finally {
      setBusy(false);
    }
  };
  const start = (kind, row) => () => setOpen({ kind, row, comment: "", reference: "", date: today() });
  const submit = (e) => {
    e.preventDefault();
    run(async () => {
      const refund = open.kind === "refund" ? { reference: open.reference.trim(), date: open.date } : {};
      const { data } = await axiosInstance.post(ACTIONS[open.kind].url, { paymentId: open.row.paymentId, comment: open.comment.trim() || null, ...refund });
      setOpen(null);
      onChange();
      return data.message;
    });
  };
  const addNote = (e) => {
    e.preventDefault();
    run(async () => {
      await axiosInstance.post(URL.COMMENT_ADD, { loanId, comment: note });
      setNote("");
      await load();
      return "Note saved";
    });
  };
  const receipt = (row) => () => run(async () => {
    await download(`${URL.RECEIPT_PDF}/${row.paymentId}`, undefined, `receipt-${row.paymentId}.pdf`);
    return "Receipt downloaded.";
  });

  return (
    <>
      {message && <div className={`alert alert-${message.tone} py-2`} role="status">{message.text}</div>}
      <div className="card mb-3"><div className="card-body">
        <h2 className="h6">Payments</h2>
        {open && (
          <form className="border rounded p-3 mb-3 row g-2 mx-0" onSubmit={submit}>
            <div className="col-12"><strong>{ACTIONS[open.kind].title}</strong> · payment {open.row.paymentId}, {inr(open.kind === "rollback" ? open.row.amount : open.row.extra)}
              <div className="small text-muted">{ACTIONS[open.kind].about}</div></div>
            {open.kind === "refund" && (
              <>
                <div className="col-md-4"><input id="act-ref" required maxLength={120} className="form-control form-control-sm" placeholder="UTR of the refund" aria-label="UTR of the refund"
                  value={open.reference} onChange={(e) => setOpen({ ...open, reference: e.target.value })} /></div>
                <div className="col-md-3"><input type="date" required max={today()} className="form-control form-control-sm" aria-label="Refund date"
                  value={open.date} onChange={(e) => setOpen({ ...open, date: e.target.value })} /></div>
              </>
            )}
            <div className="col-md-5"><input id="act-comment" required={!!ACTIONS[open.kind].needed} maxLength={1500} className="form-control form-control-sm" placeholder="Reason" aria-label="Reason"
              value={open.comment} onChange={(e) => setOpen({ ...open, comment: e.target.value })} /></div>
            <div className="col-12 d-flex gap-2">
              <button type="submit" className="btn btn-sm btn-primary" disabled={busy}>{ACTIONS[open.kind].button}</button>
              <button type="button" className="btn btn-sm btn-light" onClick={() => setOpen(null)}>Cancel</button>
            </div>
          </form>
        )}
        <div className="table-responsive"><table className="table table-sm table-hover align-middle text-nowrap">
          <thead><tr><th>ID</th><th>Type</th><th>Date</th><th>Amount</th><th>Principal</th><th>Interest</th><th>Charges</th><th>Extra</th><th>Reference</th><th>Mode</th><th></th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.paymentId} className={r.rolledBack ? "text-muted" : ""}>
                <td>{r.paymentId}</td><td>{r.type}{r.rolledBack && <span className="badge bg-secondary ms-1">Rolled back</span>}</td><td>{fmtDate(r.date)}</td>
                <td>{inr(r.amount)}</td><td>{inr(r.principal)}</td><td>{inr(r.interest)}</td><td>{inr(r.charges)}</td><td>{inr(r.extra)}</td><td>{r.reference || "-"}</td><td>{r.mode || "-"}</td>
                <td className="d-flex gap-1">
                  {!r.rolledBack && r.type !== "Refund" && <button type="button" className="btn btn-sm btn-light" disabled={busy} onClick={receipt(r)}>Receipt</button>}
                  {can.paymentCorrect && r.extra > 0 && running && <button type="button" className="btn btn-sm btn-light" disabled={busy} onClick={start("apply", r)}>Use extra</button>}
                  {can.paymentCorrect && r.extra > 0 && <button type="button" className="btn btn-sm btn-light" disabled={busy} onClick={start("refund", r)}>Refund extra</button>}
                  {can.paymentCorrect && r.canRollBack && <button type="button" className="btn btn-sm btn-outline-danger" disabled={busy} onClick={start("rollback", r)}>Undo payment</button>}
                </td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={11} className="text-center text-muted py-3">No payments yet</td></tr>}
          </tbody>
        </table></div>
      </div></div>
      <div className="card mb-3"><div className="card-body">
        <h2 className="h6">Notes</h2>
        {can.loanNote && (
          <form className="d-flex gap-2 mb-2" onSubmit={addNote}>
            <input id="loan-note" required maxLength={1500} className="form-control form-control-sm" aria-label="New note" value={note} onChange={(e) => setNote(e.target.value)} />
            <button type="submit" className="btn btn-sm btn-primary text-nowrap" disabled={busy}>Add note</button>
          </form>
        )}
        {notes.map((n) => <div className="small border-bottom py-1 text-break" key={n.id}><span className="text-muted">{fmtDate(n.createDate)} · {n.commentBy}</span> {n.comment}</div>)}
        {!notes.length && <div className="small text-muted">No notes yet</div>}
      </div></div>
    </>
  );
};

export default LoanPayments;
