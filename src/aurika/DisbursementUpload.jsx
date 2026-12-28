import React, { useRef, useState } from "react";
import * as XLSX from "xlsx";
import axiosInstance from "../request";
import { URL } from "../api";
import { serverMessage } from "../serverMessage";
import { rowsOf, today } from "./format";

const HEAD = ["application_id", "disbursal_amount", "disbursal_utr", "gateway_status", "disbursal_date", "payout_id"];
const BADGE = { SUCCESS: "bg-success", ALREADY_DISBURSED: "bg-secondary", FAILED: "bg-danger" };
const MOST = 1000; // rows the backend gives at once

/** Payouts made at the bank are recorded from an Excel file: the loan becomes active and gets its EMI schedule. */
const DisbursementUpload = () => {
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const input = useRef();

  const template = async () => {
    setError("");
    try {
      const waiting = rowsOf(await axiosInstance.get(URL.DISBURSALS, { params: { status: 4, size: MOST } }));
      const day = today().replace(/-/g, "");
      const sheet = XLSX.utils.aoa_to_sheet([HEAD, ...waiting.map((w) => [w.application_id, w.disbursal_amt, "", "", day, ""])]);
      // Text cells: Excel would cut a long UTR typed as a number.
      for (let r = 1; r <= Math.max(waiting.length, 50); r++) {
        const at = XLSX.utils.encode_cell({ r, c: 2 });
        sheet[at] = { t: "s", v: "", z: "@" };
      }
      sheet["!ref"] = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: Math.max(waiting.length, 50), c: HEAD.length - 1 } });
      sheet["!cols"] = HEAD.map(() => ({ wch: 24 }));
      const book = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, sheet, "Disbursement");
      XLSX.writeFile(book, `disbursement_${day}.xlsx`);
    } catch (err) {
      setError(serverMessage(err, "The waiting loans could not be read. Please try again."));
    }
  };

  const upload = async (e) => {
    e.preventDefault();
    if (!file || busy) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const body = new FormData();
      body.append("file", file);
      const { data } = await axiosInstance.post(URL.DISBURSEMENT_UPLOAD, body, { headers: { "Content-Type": "multipart/form-data" } });
      setResult(data);
      setFile(null);
      input.current.value = "";
    } catch (err) {
      setError(serverMessage(err, "No answer came. Upload the same file again: loans already saved are not changed."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <h1 className="page-title mb-3">Upload payout file</h1>
      <div className="card mb-3"><div className="card-body">
        <ol className="mb-3 ps-3">
          <li>Download the file. It lists the loans waiting for a payout with their net amount.</li>
          <li>For each loan paid at the bank, enter the UTR and <code>SUCCESS</code> as gateway_status. Delete the other rows.</li>
          <li>Upload it. Each loan becomes active and gets its EMI schedule from the disbursal date. No money is sent from here.</li>
        </ol>
        <button type="button" className="btn btn-sm btn-outline-primary mb-3" onClick={template}><i className="bi bi-download me-1"></i>Download file</button>
        <form className="d-flex flex-wrap gap-2 align-items-center" onSubmit={upload}>
          <input ref={input} type="file" accept=".xlsx,.xls" aria-label="Payout file" className="form-control form-control-sm" style={{ maxWidth: 360 }}
                 onChange={(e) => setFile(e.target.files[0] || null)} />
          <button type="submit" className="btn btn-sm btn-primary" disabled={!file || busy}>{busy ? "Uploading…" : "Upload"}</button>
        </form>
      </div></div>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {result && (
        <div className="card"><div className="card-body">
          <p className="mb-3" role="status"><strong>{result.success}</strong> disbursed, <strong>{result.alreadyDisbursed}</strong> already disbursed, <strong>{result.failed}</strong> not saved, of {result.totalRows} rows.</p>
          <div className="table-responsive"><table className="table table-sm align-middle">
            <thead><tr><th>Row</th><th>Application ID</th><th>Loan ID</th><th>Result</th><th>Message</th></tr></thead>
            <tbody>{result.results.map((r) => (
              <tr key={r.row}><td>{r.row}</td><td>{r.applicationId || "-"}</td>
                <td>{r.loanId ? <a href={`#/LoanView?loanId=${r.loanId}`}>{r.loanId}</a> : "-"}</td>
                <td><span className={`badge ${BADGE[r.status]}`}>{r.status}</span></td><td>{r.message}</td></tr>
            ))}</tbody>
          </table></div>
        </div></div>
      )}
    </>
  );
};

export default DisbursementUpload;
