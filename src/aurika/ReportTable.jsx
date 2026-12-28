import React, { useCallback, useEffect, useRef, useState } from "react";
import axiosInstance from "../request";
import { api } from "../api";
import { download } from "../download";
import { serverMessage } from "../serverMessage";
import getPrivilegeList from "./PrivilegeList";
import { label, rowsOf, show } from "./format";
import useLsps from "./useLsps";

const PAGE = 30;
const NONE = {};

const FIELDS = {
  fromDate: { label: "From date", type: "date" },
  toDate: { label: "To date", type: "date" },
  applicationId: { label: "Application ID" },
  loanId: { label: "Loan ID", type: "number" },
  customerId: { label: "Customer ID", type: "number" },
  panNumber: { label: "PAN" },
  mobileNumber: { label: "Mobile number" },
  tranId: { label: "Transaction ID" },
};

const BADGE = {
  success: "bg-success", active: "bg-success", disbursed: "bg-success", paid: "bg-success", payment: "bg-success",
  failed: "bg-danger", overdue: "bg-danger", rejected: "bg-danger", reject: "bg-danger",
  pending: "bg-warning", due: "bg-warning", refund: "bg-warning", "rolled back": "bg-secondary", closed: "bg-primary",
  verified: "bg-success", cleared: "bg-success", standard: "bg-success", unpaid: "bg-danger", npa: "bg-danger", "not verified": "bg-warning",
  "part paid": "bg-warning", "sma-0": "bg-warning", "sma-1": "bg-warning", "sma-2": "bg-warning", foreclosed: "bg-primary", settled: "bg-primary",
};

const Cell = ({ column, value, row, can }) => {
  if (value && column === "loan_id" && can.loanDetailsView) return <a href={`#/LoanView?loanId=${value}`}>{value}</a>;
  if (value && column === "customer_id" && can.customerDetailsView) return <a href={`#/CustomerView?customerId=${value}`}>{value}</a>;
  if (value && row.customer_id && (column === "borrower_name" || column === "customer_name") && can.customerDetailsView) {
    return <a href={`#/CustomerView?customerId=${row.customer_id}`}>{value}</a>;
  }
  if (/status/.test(column) && typeof value === "string" && BADGE[value.toLowerCase()]) {
    return <span className={`badge ${BADGE[value.toLowerCase()]}`}>{value}</span>;
  }
  return show(column, value);
};

/**
 * One report of the backend: its filters, a page of rows and the Excel file.
 * report: { path, title, filters, choices: [{ name, label, options: [[value, text]] }], columns (all when left out), note }
 * action: (row) => what stands at the end of a row.
 * fixed: parameters that always apply, such as the loan of a detail page. hide: columns that page shows already.
 */
const ReportTable = ({ report, fixed = NONE, initial = NONE, hide = [], action }) => {
  const { path, filters = [], choices = [], columns } = report;
  const [form, setForm] = useState(initial);
  const [asked, setAsked] = useState({ params: initial, page: 1 });
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const latest = useRef(0); // a late answer to an earlier search is dropped
  const lsps = useLsps();
  const can = getPrivilegeList();
  const fixedKey = JSON.stringify(fixed);

  const paramsOf = useCallback((values) =>
    Object.fromEntries(Object.entries({ ...values, ...JSON.parse(fixedKey) }).filter(([, v]) => String(v ?? "").trim() !== "")
      .map(([k, v]) => [k, String(v).trim()])), [fixedKey]);

  useEffect(() => {
    const mine = ++latest.current;
    setLoading(true);
    setError("");
    axiosInstance.get(api(path), { params: { ...paramsOf(asked.params), page: asked.page - 1, size: PAGE } }) // the backend counts from 0
      .then((res) => { if (mine === latest.current) setRows(rowsOf(res)); })
      .catch((err) => {
        if (mine !== latest.current) return;
        setRows([]);
        setError(serverMessage(err, "The list could not be read. Please try again."));
      })
      .finally(() => { if (mine === latest.current) setLoading(false); });
  }, [path, asked, paramsOf]);

  const search = (e) => {
    e.preventDefault();
    setAsked({ params: form, page: 1 });
  };
  const clear = () => {
    setForm({});
    setAsked({ params: {}, page: 1 });
  };
  const excel = async () => {
    setSaving(true);
    setError("");
    try {
      await download(api(path), { ...paramsOf(asked.params), export: true }, `${report.title.replace(/[^A-Za-z0-9]+/g, "_")}.xlsx`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };
  const set = (name) => (e) => setForm({ ...form, [name]: e.target.value });

  const shown = (columns || Object.keys(rows[0] || {})).filter((c) => !hide.includes(c));
  const withLsp = filters.includes("fintechId");

  return (
    <>
      <form className="row g-2 align-items-end mb-3" onSubmit={search}>
        {filters.filter((f) => f !== "fintechId").map((name) => (
          <div className="col-auto" key={name}>
            <label className="form-label small mb-1" htmlFor={`f-${name}`}>{FIELDS[name].label}</label>
            <input id={`f-${name}`} type={FIELDS[name].type || "text"} className="form-control form-control-sm" value={form[name] || ""} onChange={set(name)} />
          </div>
        ))}
        {withLsp && (
          <div className="col-auto">
            <label className="form-label small mb-1" htmlFor="f-lsp">LSP</label>
            <select id="f-lsp" className="form-select form-select-sm" value={form.fintechId || ""} onChange={set("fintechId")}>
              <option value="">All</option>
              {lsps.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </div>
        )}
        {choices.map((c) => (
          <div className="col-auto" key={c.name}>
            <label className="form-label small mb-1" htmlFor={`f-${c.name}`}>{c.label}</label>
            <select id={`f-${c.name}`} className="form-select form-select-sm" value={form[c.name] || ""} onChange={set(c.name)}>
              <option value="">All</option>
              {c.options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
            </select>
          </div>
        ))}
        <div className="col-auto d-flex gap-2">
          {filters.length + choices.length > 0 && <button type="submit" className="btn btn-sm btn-primary">Search</button>}
          {filters.length + choices.length > 0 && <button type="button" className="btn btn-sm btn-light" onClick={clear}>Clear</button>}
          <button type="button" className="btn btn-sm btn-outline-primary" onClick={excel} disabled={saving}>
            <i className="bi bi-download me-1"></i>{saving ? "Preparing…" : "Excel"}
          </button>
        </div>
      </form>
      {report.note && <p className="text-muted small mb-2">{report.note}</p>}

      {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
      <div className="table-responsive">
        <table className="table table-sm table-hover align-middle text-nowrap">
          {shown.length > 0 && <thead><tr>{shown.map((c) => <th key={c}>{label(c)}</th>)}{action && <th></th>}</tr></thead>}
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.id ?? `${asked.page}-${i}`}>{shown.map((c) => <td key={c}><Cell column={c} value={row[c]} row={row} can={can} /></td>)}{action && <td>{action(row)}</td>}</tr>
            ))}
            {!rows.length && !error && (
              <tr><td colSpan={shown.length + 1} className="text-center text-muted py-4">{loading ? "Loading…" : "Nothing found"}</td></tr>
            )}
          </tbody>
        </table>
      </div>
      {(asked.page > 1 || rows.length === PAGE) && (
        <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
          <button type="button" className="btn btn-sm btn-outline-primary" disabled={loading || asked.page <= 1}
                  onClick={() => setAsked({ ...asked, page: asked.page - 1 })}>Prev</button>
          <span className="small text-muted">Page {asked.page}</span>
          <button type="button" className="btn btn-sm btn-outline-primary" disabled={loading || rows.length < PAGE}
                  onClick={() => setAsked({ ...asked, page: asked.page + 1 })}>Next</button>
        </div>
      )}
    </>
  );
};

export default ReportTable;
