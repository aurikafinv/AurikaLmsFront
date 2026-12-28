import React, { useCallback, useEffect, useState } from "react";
import axiosInstance from "../../request";
import { URL, api } from "../../api";
import { download } from "../../download";
import { serverMessage } from "../../serverMessage";
import { fmtDate } from "../format";
import { PAID_OUT } from "../reports";
import useLsps from "../useLsps";

/** The file for the credit bureau: made for a period, and the ones made before. */
const BureauSubmission = () => {
  const lsps = useLsps();
  const [form, setForm] = useState({ fromDate: "", toDate: "", fintechId: "", status: "" });
  const [files, setFiles] = useState(null);
  const [error, setError] = useState("");
  const [listError, setListError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setListError("");
    try {
      setFiles((await axiosInstance.get(URL.BUREAU_FILES)).data);
    } catch (err) {
      setFiles([]);
      setListError(serverMessage(err, "The earlier files could not be read."));
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const save = async (path, params, name) => {
    setBusy(true);
    setError("");
    try {
      await download(api(path), params, name);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  const make = async (e) => {
    e.preventDefault();
    await save("/bureauReport/export", Object.fromEntries(Object.entries(form).filter(([, v]) => v)), "Bureau_Submission.xlsx");
    load();
  };
  const set = (name) => (e) => setForm({ ...form, [name]: e.target.value });

  return (
    <>
      <form className="row g-2 align-items-end mb-3" onSubmit={make}>
        <div className="col-auto"><label className="form-label small mb-1" htmlFor="b-from">From date</label><input id="b-from" type="date" className="form-control form-control-sm" value={form.fromDate} onChange={set("fromDate")} /></div>
        <div className="col-auto"><label className="form-label small mb-1" htmlFor="b-to">To date</label><input id="b-to" type="date" className="form-control form-control-sm" value={form.toDate} onChange={set("toDate")} /></div>
        <div className="col-auto"><label className="form-label small mb-1" htmlFor="b-lsp">LSP</label>
          <select id="b-lsp" className="form-select form-select-sm" value={form.fintechId} onChange={set("fintechId")}>
            <option value="">All</option>{lsps.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select></div>
        <div className="col-auto"><label className="form-label small mb-1" htmlFor="b-status">{PAID_OUT.label}</label>
          <select id="b-status" className="form-select form-select-sm" value={form.status} onChange={set("status")}>
            <option value="">All</option>{PAID_OUT.options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
          </select></div>
        <div className="col-auto"><button type="submit" className="btn btn-sm btn-primary" disabled={busy}>{busy ? "Preparing…" : "Make file"}</button></div>
      </form>
      <p className="text-muted small mb-2">For the bureau, keep the loan status on All: the file must have the running loans and those closed in the period.</p>
      {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
      <h6 className="section-label">Files made before</h6>
      {listError ? <div className="text-danger small">{listError}</div> : (
        <table className="table table-sm align-middle"><thead><tr><th>File</th><th>Made on</th><th></th></tr></thead>
          <tbody>
            {files?.map((f) => (
              <tr key={f.FileName}><td>{f.FileName}</td><td>{fmtDate(f.CreatedDate)}</td>
                <td><button type="button" className="btn btn-sm btn-light" disabled={busy} onClick={() => save("/bureauReport/download", { fileName: f.FileName }, f.FileName)}>Download</button></td></tr>
            ))}
            {!files?.length && <tr><td colSpan={3} className="text-center text-muted py-3">{files ? "No file yet" : "Loading…"}</td></tr>}
          </tbody></table>
      )}
    </>
  );
};

export default BureauSubmission;
