import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axiosInstance from "../request";
import { URL } from "../api";
import { download, openFile } from "../download";
import { serverMessage } from "../serverMessage";
import getPrivilegeList from "./PrivilegeList";
import ReportTable from "./ReportTable";
import { LoanDetail, ON_CUSTOMER, useOne } from "./Details";
import { REPORT } from "./reports";
import { label, rowsOf, show } from "./format";

const Section = ({ title, action, children }) => (
  <div className="card mb-3">
    <div className="card-header bg-light d-flex justify-content-between align-items-center py-2">
      <h2 className="h6 mb-0 text-body">{title}</h2>{action}
    </div>
    <div className="card-body">{children}</div>
  </div>
);
const Nothing = ({ children }) => <div className="text-muted">{children}</div>;

const NAMES = { borrower_name: "Name", father_name: "Father's name", mobile_number: "Mobile", dob: "Date of birth", pan_number: "PAN number",
  aadhaar_number: "Aadhaar number", ifsc_code: "IFSC code", upi_id: "UPI ID", gst_number: "GST number", penny_status: "Account check",
  update_date: "Updated on", ip_address: "IP address" };

/** Read-only boxes, two in a row. shown: the full identity numbers once asked for; onShow: asks for them. */
const Fields = ({ row, columns, shown, onShow, masked = [] }) => (
  <div className="row g-3">
    {columns.map((c) => {
      const value = shown && masked.includes(c) ? shown[c] : row[c];
      return (
        <div className="col-md-6" key={c}>
          <label className="form-label mb-1" htmlFor={`d-${c}`}>{NAMES[c] || label(c)}</label>
          <input id={`d-${c}`} className="form-control bg-light" readOnly value={value === null || value === undefined || value === "" ? "" : show(c, value)} />
          {masked.includes(c) && row[c] && !shown && (
            <button type="button" className="btn btn-link btn-sm p-0 mt-1" onClick={onShow}><i className="bi bi-eye me-1"></i>Show</button>
          )}
        </div>
      );
    })}
  </div>
);

const Table = ({ rows, columns, none }) => (!rows.length ? <Nothing>{none}</Nothing> : (
  <div className="table-responsive"><table className="table table-sm align-middle mb-0">
    <thead><tr>{columns.map((c) => <th key={c}>{NAMES[c] || label(c)}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={r.id ?? i}>{columns.map((c) => <td key={c} className="text-break">{show(c, r[c])}</td>)}</tr>)}</tbody>
  </table></div>
));

const EDITS = [["fatherName", "father_name", "Father's name"], ["spouseName", "spouse_name", "Spouse name"],
  ["mobileNumber", "mobile_number", "Mobile"], ["email", "email", "Email"]];
const MARITAL = [[1, "Married"], [2, "Unmarried"], [3, "Divorced"], [4, "Widowed"]];

const EditPersonal = ({ personal, onSaved, onClose }) => {
  const [form, setForm] = useState({
    ...Object.fromEntries(EDITS.map(([name, column]) => [name, personal[column] || ""])), maritalStatus: personal.marital_status_id || "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (name) => (e) => setForm({ ...form, [name]: e.target.value });
  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await axiosInstance.post(URL.CUSTOMER_UPDATE, { ...form, maritalStatus: form.maritalStatus ? Number(form.maritalStatus) : null, customerId: personal.customer_id });
      onSaved(data);
    } catch (err) {
      setError(serverMessage(err, "The details could not be saved. Please try again."));
      setBusy(false);
    }
  };
  return (
    <form className="row g-3" onSubmit={save}>
      {error && <div className="col-12"><div className="alert alert-danger py-2 mb-0" role="alert">{error}</div></div>}
      {EDITS.map(([name, , text]) => (
        <div className="col-md-6" key={name}>
          <label className="form-label mb-1" htmlFor={`e-${name}`}>{text}</label>
          <input id={`e-${name}`} className="form-control" value={form[name]} onChange={set(name)} />
        </div>
      ))}
      <div className="col-md-6">
        <label className="form-label mb-1" htmlFor="e-marital">Marital status</label>
        <select id="e-marital" className="form-select" value={form.maritalStatus} onChange={set("maritalStatus")}>
          <option value="" disabled={!!personal.marital_status_id}>-</option>
          {MARITAL.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
        </select>
      </div>
      <div className="col-12 text-muted small">Name, date of birth, PAN and Aadhaar come from the KYC and cannot be changed here.</div>
      <div className="col-12 d-flex gap-2">
        <button type="submit" className="btn btn-sm btn-primary" disabled={busy}>Save</button>
        <button type="button" className="btn btn-sm btn-light" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
};

const PERSONAL = ["borrower_name", "father_name", "mobile_number", "spouse_name", "dob", "pan_number", "aadhaar_number", "marital_status", "gender", "occupation", "email"];
const EMPLOYMENT = ["employment_type", "company_name", "designation", "professional_email", "monthly_income", "annual_income", "salary_date", "company_type",
  "industry", "owner_name", "gst_number", "update_date"];
const ADDRESS = ["address", "landmark", "city", "state", "pin_code", "update_date"];
const BANK = ["bank_name", "account_holder", "account_number", "ifsc_code", "upi_id", "penny_status", "match_score"];
const AADHAAR = ["name", "father_name", "dob", "gender", "aadhaar_number", "status", "match_score", "create_date"];
const PAN = ["name", "pan_number", "dob", "gender", "create_date"];
const BUREAU = ["bureau", "score", "customer_name", "enquiry_id", "application_id", "report_date"];

const TABS = [["personal", "Personal"], ["employment", "Employment"], ["address", "Address"], ["bank", "Bank"], ["kyc", "KYC"], ["bureau", "Underwriting"],
  ["consents", "Consents"], ["loans", "Loans and SOA"], ["papers", "Signed Papers"], ["repayment", "Repayment"], ["activity", "Activity"]];
const REPAYMENT = ["fip", "payments", "fee"];

/** The customer's loans, the newest first and open; loanId opens that one instead. */
const Loans = ({ customerId, loanId }) => {
  const [rows, setRows] = useState(null);
  const [chosen, setChosen] = useState(loanId);
  const [error, setError] = useState("");
  const { loanDetailsView } = getPrivilegeList();
  useEffect(() => {
    let open = true;
    axiosInstance.get(URL.LOANS, { params: { customerId, size: 100 } }) // newest first
      .then((res) => { if (open) setRows(rowsOf(res)); })
      .catch((err) => { if (open) setError(serverMessage(err, "The loans could not be read. Please try again.")); });
    return () => { open = false; };
  }, [customerId]);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!rows) return <Nothing>Loading…</Nothing>;
  if (!rows.length) return <Section title="Loans"><Nothing>No loan yet</Nothing></Section>;
  const id = Number(chosen || rows[0].loan_id);
  return (
    <>
      {rows.length > 1 && (
        <div className="d-flex flex-wrap gap-2 mb-3" role="group" aria-label="Loans of this customer">
          {rows.map((l, i) => (
            <button key={l.loan_id} type="button" aria-pressed={l.loan_id === id} className={`btn btn-sm ${l.loan_id === id ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setChosen(l.loan_id)}>Loan {l.loan_id} · {show("loan_amount", l.loan_amount)} · {l.status}{i === 0 ? " · Latest" : ""}</button>
          ))}
        </div>
      )}
      {loanDetailsView ? <LoanDetail key={id} id={id} />
        : <Section title="Loans"><Table rows={rows} columns={["loan_id", "application_id", "loan_amount", "disbursed_date", "total_outstanding_amount", "status"]} /></Section>}
    </>
  );
};

const PAPERS = [["sanction_letter_id", "Sanction letter", "SanctionLetter"], ["kfs_id", "Key fact statement (KFS)", "KeyFactStatement"],
  ["agreement_id", "Loan agreement", "LoanAgreement"]];

/** The papers of each loan, the newest loan first. The NOC is made when it is asked for, and only for a closed loan. */
const SignedPapers = ({ loans }) => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { loanDetailsView } = getPrivilegeList();
  const run = (work) => async () => {
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  const papersOf = (loan) => [
    ...PAPERS.map(([key, title, file]) => ({ title, file, url: loan[key] && `${URL.SIGNED_PAPER}/${loan[key]}`, none: "Not received yet" })),
    ...(loanDetailsView ? [{ title: "NOC", file: "NOC", url: loan.closed && `${URL.NOC_PDF}/${loan.loan_id}`, none: "Available after the loan is closed" }] : []),
  ];

  if (!loans.length) return <Section title="Signed papers"><Nothing>No loan yet</Nothing></Section>;
  return (
    <>
      {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
      {loans.map((loan) => (
        <Section key={loan.loan_id} title={`Loan ${loan.loan_id}${loan.application_id ? ` · ${loan.application_id}` : ""}`}>
          <div className="table-responsive"><table className="table table-sm align-middle mb-0">
            <thead><tr><th>Document</th><th className="text-end">File</th></tr></thead>
            <tbody>
              {papersOf(loan).map(({ title, file, url, none }) => (
                <tr key={title}>
                  <td>{title}</td>
                  <td className="text-end">
                    {url ? (
                      <div className="d-inline-flex gap-2">
                        <button type="button" className="btn btn-sm btn-outline-primary" aria-label={`View ${title}`} disabled={busy} onClick={run(() => openFile(url))}>View</button>
                        <button type="button" className="btn btn-sm btn-light" aria-label={`Download ${title}`} disabled={busy}
                          onClick={run(() => download(url, undefined, `${file}-${loan.application_id || loan.loan_id}.pdf`))}>Download</button>
                      </div>
                    ) : <span className="text-muted">{none}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </Section>
      ))}
    </>
  );
};

/** Everything about a customer. The server sends the newest address, job, account and KYC. */
const CustomerPage = ({ id, start, loanId }) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);
  const [open, setOpen] = useState(start);
  const [edit, setEdit] = useState(false);
  const [shown, setShown] = useState(null);
  const can = getPrivilegeList();

  useEffect(() => {
    let here = true;
    if (!id) {
      setError("No customer was chosen.");
      return undefined;
    }
    axiosInstance.get(URL.CUSTOMER_DETAILS, { params: { customerId: id } })
      .then((res) => { if (here) setData(res.data); })
      .catch((err) => { if (here) setError(serverMessage(err, "The customer could not be read. Please try again.")); });
    return () => { here = false; };
  }, [id, open]);

  const reveal = async () => {
    try {
      setShown((await axiosInstance.get(URL.CUSTOMER_IDENTITY, { params: { customerId: id } })).data);
    } catch (err) {
      setMessage({ tone: "danger", text: serverMessage(err, "The numbers could not be read. Please try again.") });
    }
  };
  const report = (url, name) => async () => {
    setMessage(null);
    try {
      await download(`${url}/${encodeURIComponent(data.bureau.application_id)}`, undefined, `${name}-${data.bureau.application_id}.pdf`);
    } catch (err) {
      setMessage({ tone: "danger", text: err.message });
    }
  };

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!data) return <Nothing>Loading…</Nothing>;
  const { personal, employment, addresses, bank, aadhaar, pan, bureau } = data;
  const identity = { shown, onShow: reveal };
  const permanent = addresses.find((a) => a.type_id === 3);
  return (
    <>
      <div className="mb-3">
        <h1 className="page-title mb-0">{personal.borrower_name || `Customer ${id}`}</h1>
        <div className="text-muted small">Customer ID {id} · {personal.mobile_number || "-"}</div>
      </div>
      <ul className="nav nav-tabs mb-3">
        {TABS.map(([key, title]) => (
          <li className="nav-item" key={key}>
            <button type="button" className={`nav-link ${open === key ? "active" : ""}`} onClick={() => { setOpen(key); setEdit(false); setMessage(null); }}>{title}</button>
          </li>
        ))}
      </ul>
      {message && <div className={`alert alert-${message.tone} py-2`} role="status">{message.text}</div>}

      {open === "personal" && (
        <>
          <Section title="Personal details" action={can.customerEdit && !edit && <button type="button" className="btn btn-sm btn-warning" onClick={() => { setMessage(null); setEdit(true); }}>Edit</button>}>
            {edit ? <EditPersonal personal={personal} onClose={() => setEdit(false)}
              onSaved={(fresh) => { setData(fresh); setEdit(false); setMessage({ tone: "success", text: "Details saved." }); }} />
              : <Fields row={personal} columns={PERSONAL} masked={["dob", "pan_number", "aadhaar_number"]} {...identity} />}
          </Section>
          <Section title="Aadhaar (DigiLocker) address">
            {permanent ? <Fields row={permanent} columns={["address", "city", "state", "pin_code"]} /> : <Nothing>No DigiLocker address found</Nothing>}
          </Section>
          <Section title="References"><Table rows={data.references} columns={["name", "relation", "phone"]} none="No reference found" /></Section>
        </>
      )}
      {open === "employment" && <Section title="Employment">{employment ? <Fields row={employment} columns={EMPLOYMENT} /> : <Nothing>No employment details found</Nothing>}</Section>}
      {open === "address" && (addresses.length
        ? addresses.map((a) => <Section key={a.type_id} title={`${a.address_type} address`}><Fields row={a} columns={ADDRESS} /></Section>)
        : <Section title="Address"><Nothing>No address found</Nothing></Section>)}
      {open === "bank" && <Section title="Bank account">{bank ? <Fields row={bank} columns={BANK} masked={["account_number"]} {...identity} /> : <Nothing>No bank account found</Nothing>}</Section>}
      {open === "kyc" && (
        <>
          <Section title="Aadhaar">{aadhaar ? <Fields row={aadhaar} columns={AADHAAR} /> : <Nothing>No Aadhaar check found</Nothing>}</Section>
          <Section title="PAN">{pan ? <Fields row={pan} columns={PAN} /> : <Nothing>No PAN check found</Nothing>}</Section>
          <Section title="Documents"><Table rows={data.documents} columns={["document_name", "application_id", "create_date"]} none="No document found" /></Section>
        </>
      )}
      {open === "bureau" && (
        <Section title="Credit bureau" action={bureau?.application_id && (
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-sm btn-outline-primary" onClick={report(URL.CIBIL_PDF, "CIBIL")}>CIBIL PDF</button>
            <button type="button" className="btn btn-sm btn-outline-primary" onClick={report(URL.EXPERIAN_PDF, "Experian")}>Experian PDF</button>
          </div>
        )}>{bureau ? <Fields row={bureau} columns={BUREAU} /> : <Nothing>No bureau report found</Nothing>}</Section>
      )}
      {open === "consents" && <Section title="Consents"><Table rows={data.consents} columns={["consent", "given", "consent_date", "application_id", "ip_address", "device"]} none="No consent found" /></Section>}
      {open === "loans" && <Loans customerId={id} loanId={loanId} />}
      {open === "papers" && <SignedPapers loans={data.signed_papers || []} />}
      {open === "repayment" && REPAYMENT.map((key) => (
        <Section key={key} title={REPORT[key].title}>
          <ReportTable report={{ ...REPORT[key], filters: [], choices: [], note: undefined }} fixed={{ customerId: id }} hide={[...ON_CUSTOMER, "id", "pin_code", "state_name"]} />
        </Section>
      ))}
      {open === "activity" && <Section title="Activity"><Table rows={data.activity} columns={["create_date", "loan_id", "comment", "comment_by"]} none="Nothing yet" /></Section>}
    </>
  );
};

export const CustomerView = () => {
  const id = useSearchParams()[0].get("customerId");
  return <CustomerPage key={id} id={id} start="personal" />;
};

/** The loan that was opened, inside the page of its customer. Without the right to see customers, the loan alone. */
export const LoanView = () => {
  const loanId = useSearchParams()[0].get("loanId");
  return getPrivilegeList().customerDetailsView ? <LoanOfCustomer key={loanId} loanId={loanId} /> : <LoanDetail key={loanId} id={loanId} />;
};

const LoanOfCustomer = ({ loanId }) => {
  const { row, error } = useOne(URL.LOANS, "loanId", loanId);
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!row) return <Nothing>Loading…</Nothing>;
  return <CustomerPage id={row.customer_id} start="loans" loanId={loanId} />;
};
