import React, { useEffect, useState } from "react";
import axiosInstance from "../request";
import { URL } from "../api";
import { serverMessage } from "../serverMessage";
import Pager from "./Pager";
import useLsps from "./useLsps";

const BADGE = { SENT: "bg-success", PENDING: "bg-warning", FAILED: "bg-danger" };
const time = (value) => (value ? String(value).slice(0, 16).replace("T", " ") : "-");

const WebhookLog = () => {
  const lsps = useLsps();
  const [form, setForm] = useState({ lspCode: "", applicationId: "" });
  const [asked, setAsked] = useState(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!asked) return undefined;
    let current = true;
    setData(null);
    setError("");
    setOpen(null);
    axiosInstance.get(URL.WEBHOOK_LOG, { params: { ...asked, size: 30 } })
      .then((res) => { if (current) setData(res.data); })
      .catch((err) => { if (current) setError(serverMessage(err, "The log could not be read. Please try again.")); });
    return () => { current = false; };
  }, [asked]);

  return (
    <>
      <h1 className="page-title mb-3">Webhook log</h1>
      <div className="card"><div className="card-body">
        <form className="row g-2 align-items-end mb-3" onSubmit={(e) => { e.preventDefault(); setAsked({ ...form, page: 0 }); }}>
          <div className="col-auto">
            <label className="form-label small mb-1" htmlFor="wh-lsp">LSP</label>
            <select id="wh-lsp" required className="form-select form-select-sm" value={form.lspCode} onChange={(e) => setForm({ ...form, lspCode: e.target.value })}>
              <option value="">Choose</option>
              {lsps.map((l) => <option key={l.id} value={l.userName}>{l.name}</option>)}
            </select>
          </div>
          <div className="col-auto">
            <label className="form-label small mb-1" htmlFor="wh-app">Application ID</label>
            <input id="wh-app" className="form-control form-control-sm" value={form.applicationId} onChange={(e) => setForm({ ...form, applicationId: e.target.value })} />
          </div>
          <div className="col-auto"><button type="submit" className="btn btn-sm btn-primary">Search</button></div>
        </form>
        {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
        {!asked && <div className="text-muted">Choose an LSP to see what was sent to it.</div>}
        {asked && !error && (
          <div className="table-responsive"><table className="table table-sm align-middle">
            <thead><tr><th>Made</th><th>Event</th><th>Application ID</th><th>Status</th><th>Tries</th><th>HTTP</th><th>Delivered</th><th>Error</th><th></th></tr></thead>
            <tbody>
              {data?.content.map((w) => (
                <React.Fragment key={w.id}>
                  <tr>
                    <td className="text-nowrap">{time(w.createdAt)}</td><td>{w.eventType}</td><td>{w.applicationId}</td>
                    <td><span className={`badge ${BADGE[w.deliveryStatus] || "bg-secondary"}`}>{w.deliveryStatus}</span></td>
                    <td>{w.attempts}</td><td>{w.httpStatusCode ?? "-"}</td><td className="text-nowrap">{time(w.deliveredAt)}</td><td className="text-break">{w.deliveryError || "-"}</td>
                    <td><button type="button" className="btn btn-sm btn-light" onClick={() => setOpen(open === w.id ? null : w.id)}>{open === w.id ? "Hide" : "Data"}</button></td>
                  </tr>
                  {open === w.id && <tr><td colSpan={9}><code className="text-break">{w.requestData}</code></td></tr>}
                </React.Fragment>
              ))}
              {!data?.content.length && <tr><td colSpan={9} className="text-center text-muted py-4">{data ? "Nothing was sent" : "Loading…"}</td></tr>}
            </tbody>
          </table></div>
        )}
        {data && <Pager page={asked.page + 1} pages={data.totalPages} onPage={(p) => setAsked({ ...asked, page: p - 1 })} />}
      </div></div>
    </>
  );
};

export default WebhookLog;
