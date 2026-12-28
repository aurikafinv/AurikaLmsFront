import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axiosInstance from "../request";
import { api, URL } from "../api";
import { serverMessage } from "../serverMessage";
import getPrivilegeList from "./PrivilegeList";
import ReportTable from "./ReportTable";

// The codes of the backend's GrievanceService: the place in the list, from 1.
const CATEGORIES = ["Loan Status & Application", "Payment & Repayment Issues", "CIBIL / CIC Reporting", "Loan Closure & NOC", "Recovery Harassment & Misconduct",
  "Financial Hardship & Settlement", "Fraud & Unauthorized Loan", "Legal Notice", "Loan Documents & Account Information", "RBI Complaint", "Court Order"];
const CLASSIFICATIONS = ["Complaint", "Information Request", "Query", "Service Request", "Dispute"];
const STATUSES = ["Open/In Progress", "Pending Client", "Escalated", "Resolved"];
const options = (names) => names.map((n, i) => [i + 1, n]);

const LIST = {
  title: "Grievances", path: "/grievance/get", filters: ["fromDate", "toDate", "applicationId", "loanId", "fintechId"],
  choices: [{ name: "status", label: "Status", options: options(STATUSES) }],
  columns: ["complaint_no", "loan_id", "application_id", "borrower_name", "fintech_name", "category", "classification", "status", "assigned_to", "create_date", "close_date", "days_open"],
};

export const GrievanceList = () => {
  const can = getPrivilegeList();
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="page-title mb-0">Grievances</h1>
        {can.grievanceEdit && <Link className="btn btn-sm btn-primary" to="/GrievanceForm"><i className="bi bi-plus-lg me-1"></i>New complaint</Link>}
      </div>
      <div className="card"><div className="card-body">
        <ReportTable report={LIST} action={can.grievanceEdit ? (row) => <Link className="btn btn-sm btn-light" to={`/GrievanceForm?no=${encodeURIComponent(row.complaint_no)}`}>Edit</Link> : undefined} />
      </div></div>
    </>
  );
};

const NEW = { applicationId: "", category: "", classification: "1", status: "1", assignedTo: "", action: "", remark: "" };

export const GrievanceForm = () => {
  const no = useSearchParams()[0].get("no");
  const navigate = useNavigate();
  const [form, setForm] = useState(NEW);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let open = true;
    setForm(NEW);
    setError("");
    if (no) {
      axiosInstance.get(api(LIST.path), { params: { complaintNo: no } })
        .then(({ data: [row] }) => {
          if (!open) return;
          if (!row) setError("This complaint was not found.");
          else setForm({ id: row.id, applicationId: row.application_id, category: CATEGORIES.indexOf(row.category) + 1, classification: CLASSIFICATIONS.indexOf(row.classification) + 1,
            status: STATUSES.indexOf(row.status) + 1, assignedTo: row.assigned_to || "", action: row.action || "", remark: row.remark || "" });
        })
        .catch((err) => { if (open) setError(serverMessage(err, "The complaint could not be read. Please try again.")); });
    }
    return () => { open = false; };
  }, [no]);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await axiosInstance.post(no ? URL.GRIEVANCE_UPDATE : URL.GRIEVANCE_ADD,
        { ...form, category: Number(form.category), classification: Number(form.classification), status: Number(form.status) });
      navigate("/Grievances");
    } catch (err) {
      setError(serverMessage(err, "The complaint was not saved. Please try again."));
    } finally {
      setBusy(false);
    }
  };
  const set = (name) => (e) => setForm({ ...form, [name]: e.target.value });
  const select = (name, text, names) => (
    <div className="col-md-4">
      <label className="form-label" htmlFor={`g-${name}`}>{text}</label>
      <select id={`g-${name}`} required className="form-select" value={form[name]} onChange={set(name)}>
        <option value="" disabled>Choose</option>
        {options(names).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </div>
  );
  const field = (name, text, max, more) => (
    <div className="col-md-4">
      <label className="form-label" htmlFor={`g-${name}`}>{text}</label>
      <input id={`g-${name}`} maxLength={max} className="form-control" value={form[name]} onChange={set(name)} {...more} />
    </div>
  );

  return (
    <>
      <h1 className="page-title mb-3">{no ? `Complaint ${no}` : "New complaint"}</h1>
      {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
      <div className="card"><div className="card-body">
        <form className="row g-3" onSubmit={submit}>
          {field("applicationId", "Application ID", 255, { required: true, disabled: !!no })}
          {select("category", "Category", CATEGORIES)}
          {select("classification", "Type", CLASSIFICATIONS)}
          {select("status", "Status", STATUSES)}
          {field("assignedTo", "Assigned to", 150)}
          {field("action", "Action taken", 255)}
          <div className="col-12">
            <label className="form-label" htmlFor="g-remark">What the customer said</label>
            <textarea id="g-remark" rows={4} maxLength={2000} className="form-control" value={form.remark} onChange={set("remark")} />
          </div>
          <div className="col-12 d-flex gap-2">
            <button type="submit" className="btn btn-primary" disabled={busy || (!!no && !form.id)}>{busy ? "Saving…" : "Save"}</button>
            <Link className="btn btn-light" to="/Grievances">Cancel</Link>
          </div>
        </form>
      </div></div>
    </>
  );
};
