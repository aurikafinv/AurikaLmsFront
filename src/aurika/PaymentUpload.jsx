import React, { useRef, useState } from "react";
import * as XLSX from "xlsx";
import axiosInstance from "../request";
import { URL } from "../api";
import { serverMessage } from "../serverMessage";

const HEAD = ["application_id", "tran_date", "tran_amount", "tran_id", "mode"];
const ROWS = 200;

/** Payments that came in at the bank, many at once from an Excel file. */
const PaymentUpload = () => {
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const input = useRef();

  const template = () => {
    const sheet = XLSX.utils.aoa_to_sheet([HEAD]);
    // Text cells for ID, date and transaction ID: Excel would cut a long number.
    for (let r = 1; r <= ROWS; r++) for (const c of [0, 1, 3]) sheet[XLSX.utils.encode_cell({ r, c })] = { t: "s", v: "", z: "@" };
    sheet["!ref"] = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: ROWS, c: HEAD.length - 1 } });
    sheet["!cols"] = HEAD.map(() => ({ wch: 24 }));
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, "Payments");
    XLSX.writeFile(book, "payments.xlsx");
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
      const { data } = await axiosInstance.post(URL.PAYMENT_UPLOAD, body, { headers: { "Content-Type": "multipart/form-data" } });
      setResult(data);
      setFile(null);
      input.current.value = "";
    } catch (err) {
      setError(serverMessage(err, "No answer came. Upload the same file again: a transaction ID is only saved once."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <h1 className="page-title mb-3">Upload payments</h1>
      <div className="card mb-3"><div className="card-body">
        <ol className="mb-3 ps-3">
          <li>Download the file and enter one payment per row. Dates are YYYYMMDD, such as 20261228.</li>
          <li>Money that is more than due pays the next EMIs. A loan with nothing left to pay is closed.</li>
          <li>Rows are saved one by one. A row that is refused does not stop the others.</li>
        </ol>
        <button type="button" className="btn btn-sm btn-outline-primary mb-3" onClick={template}><i className="bi bi-download me-1"></i>Download file</button>
        <form className="d-flex flex-wrap gap-2 align-items-center" onSubmit={upload}>
          <input ref={input} type="file" accept=".xlsx,.xls" aria-label="Payment file" className="form-control form-control-sm" style={{ maxWidth: 360 }}
                 onChange={(e) => setFile(e.target.files[0] || null)} />
          <button type="submit" className="btn btn-sm btn-primary" disabled={!file || busy}>{busy ? "Uploading…" : "Upload"}</button>
        </form>
      </div></div>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {result && (
        <div className="card"><div className="card-body">
          <p className="mb-3" role="status"><strong>{result.success}</strong> saved, <strong>{result.failed}</strong> not saved, of {result.totalRows} rows.</p>
          <div className="table-responsive"><table className="table table-sm align-middle">
            <thead><tr><th>Row</th><th>Application ID</th><th>Loan ID</th><th>Result</th><th>Message</th></tr></thead>
            <tbody>{result.results.map((r) => (
              <tr key={r.row}><td>{r.row}</td><td>{r.applicationId || "-"}</td>
                <td>{r.loanId ? <a href={`#/LoanView?loanId=${r.loanId}`}>{r.loanId}</a> : "-"}</td>
                <td><span className={`badge ${r.status === "SUCCESS" ? "bg-success" : "bg-danger"}`}>{r.status}</span></td><td>{r.message}</td></tr>
            ))}</tbody>
          </table></div>
        </div></div>
      )}
    </>
  );
};

export default PaymentUpload;
