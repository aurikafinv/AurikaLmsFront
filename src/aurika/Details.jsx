import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axiosInstance from "../request";
import { URL } from "../api";
import { download } from "../download";
import { serverMessage } from "../serverMessage";
import getPrivilegeList from "./PrivilegeList";
import LoanPayments from "./LoanPayments";
import ReportTable from "./ReportTable";
import { REPORT } from "./reports";
import { inr, label, rowsOf, show } from "./format";

/** The first row a report has for this loan or customer. */
const useOne = (url, name, id) => {
  const [state, setState] = useState({});
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let open = true;
    if (!id) {
      setState({ error: "No record was chosen." });
      return undefined;
    }
    axiosInstance.get(url, { params: { [name]: id } })
      .then((res) => { if (open) setState(rowsOf(res)[0] ? { row: rowsOf(res)[0] } : { error: "Nothing found for this ID." }); })
      .catch((err) => { if (open) setState({ error: serverMessage(err, "The details could not be read. Please try again.") }); });
    return () => { open = false; };
  }, [url, name, id, version]);
  return { ...state, reload: () => setVersion((v) => v + 1) };
};

const Facts = ({ row, columns }) => (
  <div className="row g-3">
    {columns.map((c) => (
      <div className="col-xl-3 col-md-4 col-6" key={c}>
        <div className="text-muted small">{label(c)}</div>
        <div className="fw-semibold text-break">{show(c, row[c])}</div>
      </div>
    ))}
  </div>
);

const Tabs = ({ tabs, fixed, hide, version = 0 }) => {
  const [open, setOpen] = useState(tabs[0]);
  return (
    <div className="card"><div className="card-body">
      <ul className="nav nav-tabs mb-3">
        {tabs.map((key) => (
          <li className="nav-item" key={key}>
            <button type="button" className={`nav-link ${open === key ? "active" : ""}`} onClick={() => setOpen(key)}>{REPORT[key].title}</button>
          </li>
        ))}
      </ul>
      <ReportTable key={`${open}-${version}`} report={{ ...REPORT[open], filters: [], choices: [], note: undefined }} fixed={fixed} hide={hide} />
    </div></div>
  );
};

const LOAN_FACTS = ["application_id", "fintech_name", "loan_amount", "disbursed_amount", "disbursed_date", "utr_number", "roi", "repayment_type",
  "number_of_emi", "emi_amount", "tenure", "processing_fees", "combined_gst", "total_outstanding_principal", "total_outstanding_interest",
  "total_outstanding_charges", "dpd", "close_date"];
const CUSTOMER_FACTS = ["customer_id", "application_id", "fintech_name", "dob", "gender", "pan_number", "mobile_number", "email", "company_name",
  "employment_type", "annual_income", "current_address", "current_city", "current_state", "permanent_address", "office_address"];

const ON_CUSTOMER = ["customer_id", "borrower_name", "mobile_number", "pan_number", "dob", "gender", "email"];
const ON_LOAN = [...ON_CUSTOMER, "id", "loan_id", "application_id", "fintech_name", "loan_amount", "disbursal_date", "emi_status", "pin_code", "state_name", "loan_status", "close_date"];
const LOAN_TABS = ["fip", "fee"];
const CUSTOMER_TABS = ["loans", "aadhaar"];

export const LoanView = () => {
  const id = useSearchParams()[0].get("loanId");
  const { row, error, reload } = useOne(URL.LOANS, "loanId", id);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const [version, setVersion] = useState(0);
  const can = getPrivilegeList();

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
  const charge = (url, name) => () => {
    if (!window.confirm(`Make the ${name} of loan ${id} up to today?`)) return;
    run(async () => {
      const { data } = await axiosInstance.post(url, null, { params: { applicationId: row.application_id } });
      reload();
      setVersion((v) => v + 1);
      return `${name}: ${inr(data.totalCharged)} charged on ${data.emis.length} EMI(s).`;
    });
  };
  const pdf = (url, name, of = row?.application_id) => () => run(async () => {
    await download(`${url}/${encodeURIComponent(of)}`, undefined, `${name}-${of}.pdf`);
    return `${name} downloaded.`;
  });

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!row) return <div className="text-muted">Loading…</div>;
  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="page-title mb-0">Loan {id} · {row.borrower_name || "-"} <span className="badge bg-secondary ms-1">{row.status}</span></h1>
        <div className="d-flex flex-wrap gap-2">
          {can.paymentEntry && row.status === "Disbursed" && <Link className="btn btn-sm btn-primary" to={`/RecordPayment?loanId=${id}`}>Record payment</Link>}
          {row.disbursed_date && <button type="button" className="btn btn-sm btn-outline-primary" disabled={busy} onClick={pdf(URL.STATEMENT_PDF, "Statement", id)}>Statement</button>}
          {row.status === "Closed" && <button type="button" className="btn btn-sm btn-outline-primary" disabled={busy} onClick={pdf(URL.NOC_PDF, "NOC", id)}>NOC</button>}
          {can.chargeNow && row.application_id && (
            <>
              <button type="button" className="btn btn-sm btn-light" disabled={busy} onClick={charge(URL.OVERDUE_CHARGE, "Overdue charge")}>Overdue charge</button>
              <button type="button" className="btn btn-sm btn-light" disabled={busy} onClick={charge(URL.PENAL_CHARGE, "Penal charge")}>Penal charge</button>
            </>
          )}
          {row.application_id && (
            <>
              <button type="button" className="btn btn-sm btn-outline-primary" disabled={busy} onClick={pdf(URL.CIBIL_PDF, "CIBIL")}>CIBIL PDF</button>
              <button type="button" className="btn btn-sm btn-outline-primary" disabled={busy} onClick={pdf(URL.EXPERIAN_PDF, "Experian")}>Experian PDF</button>
            </>
          )}
        </div>
      </div>
      {message && <div className={`alert alert-${message.tone} py-2`} role="status">{message.text}</div>}
      <div className="card mb-3"><div className="card-body"><Facts row={row} columns={LOAN_FACTS} /></div></div>
      <LoanPayments loanId={id} running={row.status === "Disbursed"} version={version} onChange={() => { reload(); setVersion((v) => v + 1); }} />
      <Tabs key={id} tabs={LOAN_TABS} fixed={{ loanId: id }} hide={ON_LOAN} version={version} />
    </>
  );
};

export const CustomerView = () => {
  const id = useSearchParams()[0].get("customerId");
  const { row, error } = useOne(URL.CUSTOMERS, "customerId", id);
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!row) return <div className="text-muted">Loading…</div>;
  return (
    <>
      <h1 className="page-title mb-3">{row.borrower_name || `Customer ${id}`}</h1>
      <div className="card mb-3"><div className="card-body"><Facts row={row} columns={CUSTOMER_FACTS} /></div></div>
      <Tabs key={id} tabs={CUSTOMER_TABS} fixed={{ customerId: id }} hide={ON_CUSTOMER} />
    </>
  );
};
