import React, { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axiosInstance from "../request";
import { URL } from "../api";
import { serverMessage } from "../serverMessage";
import getPrivilegeList from "./PrivilegeList";
import { fmtDate } from "./format";

export const LspList = () => {
  const [lsps, setLsps] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const can = getPrivilegeList();

  const load = useCallback(async () => {
    setError("");
    try {
      setLsps((await axiosInstance.get(URL.LSP_LIST)).data);
    } catch (err) {
      setLsps([]);
      setError(serverMessage(err, "The LSPs could not be read. Please try again."));
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const toggle = async (lsp) => {
    if (!window.confirm(lsp.isActive ? `Make ${lsp.name} inactive? No new applications are taken from it.` : `Make ${lsp.name} active again?`)) return;
    setBusy(true);
    try {
      await axiosInstance.post(URL.LSP_STATUS, null, { params: { id: lsp.id, isActive: !lsp.isActive } });
      await load();
    } catch (err) {
      setError(serverMessage(err, "The status was not changed."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="page-title mb-0">LSPs</h1>
        {can.lspEdit && <Link className="btn btn-sm btn-primary" to="/LspForm"><i className="bi bi-plus-lg me-1"></i>Add LSP</Link>}
      </div>
      {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
      <div className="card"><div className="card-body"><div className="table-responsive">
        <table className="table table-sm table-hover align-middle">
          <thead><tr><th>ID</th><th>Name</th><th>Code</th><th>Email</th><th>Phone</th><th>Overdue %/day</th><th>Penal %/day</th><th>Cap %</th><th>Bounce ₹</th><th>Added</th><th>Status</th>{can.lspEdit && <th>Action</th>}</tr></thead>
          <tbody>
            {lsps?.map((l) => (
              <tr key={l.id}>
                <td>{l.id}</td><td className="fw-semibold">{l.name}</td><td>{l.userName}</td><td>{l.emailId || "-"}</td><td>{l.phoneNumber || "-"}</td>
                <td>{l.overdueInterest ?? "-"}</td><td>{l.penalCharge ?? "-"}</td><td>{l.cappingPercentage ?? "-"}</td><td>{l.bounceCharge ?? "-"}</td><td>{fmtDate(l.createDate)}</td>
                <td><span className={`badge ${l.isActive ? "bg-success" : "bg-secondary"}`}>{l.isActive ? "Active" : "Inactive"}</span></td>
                {can.lspEdit && (
                  <td className="text-nowrap">
                    <Link className="btn btn-sm btn-light me-2" to={`/LspForm?id=${l.id}`}>Edit</Link>
                    <button type="button" className="btn btn-sm btn-light" disabled={busy} onClick={() => toggle(l)}>{l.isActive ? "Make inactive" : "Make active"}</button>
                  </td>
                )}
              </tr>
            ))}
            {!lsps?.length && !error && <tr><td colSpan={12} className="text-center text-muted py-4">{lsps ? "No LSP added yet" : "Loading…"}</td></tr>}
          </tbody>
        </table>
      </div></div></div>
    </>
  );
};

const SECTIONS = [
  ["Company", [["name", "Name", true], ["userName", "LSP code", true], ["brandName", "Brand name"], ["emailId", "Email", true, "email"], ["phoneNumber", "Phone number", true, "tel"],
    ["gstNumber", "GST number"], ["cinNumber", "CIN"], ["companyPanNumber", "Company PAN"], ["companyAddress", "Address"], ["state", "State"]]],
  ["Contact person", [["spocName", "Name"], ["spocPhoneNumber", "Phone number", false, "tel"], ["spocEmail", "Email", false, "email"]]],
  ["Grievance officer", [["grievanceOfficerName", "Name"], ["grievanceOfficerPhone", "Phone number", false, "tel"], ["grievanceOfficerEmail", "Email", false, "email"]]],
  ["Charges", [["overdueInterest", "Overdue charge, % per day", false, "number"], ["penalCharge", "Penal charge, % per day", false, "number"],
    ["cappingPercentage", "Cap, % of loan amount", false, "number"], ["bounceCharge", "Bounce charge, ₹ per missed EMI, GST included", false, "number"]]],
];
const NUMBERS = ["overdueInterest", "penalCharge", "cappingPercentage", "bounceCharge"];

export const LspForm = () => {
  const id = useSearchParams()[0].get("id");
  const [saved, setSaved] = useState(null); // as the server has it; null for a new one
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  useEffect(() => {
    let open = true;
    setSaved(null);
    setForm({});
    setDone(null);
    setError("");
    if (id) {
      axiosInstance.get(URL.LSP_GET, { params: { id } })
        .then(({ data }) => { if (open) { setSaved(data); setForm(data); } })
        .catch((err) => { if (open) setError(serverMessage(err, "The LSP could not be read. Please try again.")); });
    }
    return () => { open = false; };
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    // Only what was changed is sent.
    const changed = {};
    for (const name of [...SECTIONS.flatMap(([, fields]) => fields.map(([n]) => n)), "webhookUrl", "fullFldg"]) {
      const value = typeof form[name] === "string" ? form[name].trim() : form[name];
      if ((value ?? "") === (saved?.[name] ?? "")) continue;
      if (NUMBERS.includes(name)) {
        if (value === "") {
          setError("A charge cannot be emptied. Enter 0 for no charge.");
          return;
        }
        changed[name] = Number(value);
      } else {
        changed[name] = value;
      }
    }
    if (!Object.keys(changed).length) {
      setError("Nothing was changed.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { data } = await axiosInstance.post(id ? URL.LSP_UPDATE : URL.LSP_ADD, changed, { params: id ? { id } : undefined });
      setDone(data);
      setSaved(data.lsp);
      setForm(id ? data.lsp : {});
    } catch (err) {
      setError(serverMessage(err, "The LSP was not saved. Please try again."));
    } finally {
      setBusy(false);
    }
  };
  const set = (name) => (e) => setForm({ ...form, [name]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  if (done) {
    return (
      <div className="card"><div className="card-body">
        <h1 className="page-title">{done.lsp.name} saved</h1>
        <p>LSP ID: <strong>{done.lsp.id}</strong></p>
        {done.webhookSecret && (
          <div className="alert alert-warning">
            <strong>Webhook secret</strong>. Copy it now and give it to the LSP: it is not shown again.
            <div className="mt-2"><code className="text-break user-select-all">{done.webhookSecret}</code></div>
          </div>
        )}
        <Link className="btn btn-sm btn-primary" to="/LspList">Back to LSPs</Link>
      </div></div>
    );
  }
  return (
    <form onSubmit={submit}>
      <h1 className="page-title mb-3">{id ? "Edit LSP" : "Add LSP"}</h1>
      {SECTIONS.map(([title, fields]) => (
        <div className="card mb-3" key={title}><div className="card-body">
          <h6 className="section-label">{title}</h6>
          <div className="row g-3">
            {fields.map(([name, text, required, type = "text"]) => (
              <div className="col-lg-4 col-md-6" key={name}>
                <label className="form-label small" htmlFor={name}>{text}{required && " *"}</label>
                <input id={name} type={type} required={required} min={type === "number" ? 0 : undefined} step={type === "number" ? "any" : undefined}
                       className="form-control form-control-sm" value={form[name] ?? ""} onChange={set(name)} />
              </div>
            ))}
            {title === "Charges" && (
              <div className="col-lg-4 col-md-6 d-flex align-items-end">
                <div className="form-check">
                  <input id="fullFldg" type="checkbox" className="form-check-input" checked={!!form.fullFldg} onChange={set("fullFldg")} />
                  <label className="form-check-label small" htmlFor="fullFldg">Full FLDG</label>
                </div>
              </div>
            )}
          </div>
        </div></div>
      ))}
      <div className="card mb-3"><div className="card-body">
        <h6 className="section-label">Webhook</h6>
        <label className="form-label small" htmlFor="webhookUrl">Webhook URL</label>
        <input id="webhookUrl" type="url" className="form-control form-control-sm" value={form.webhookUrl ?? ""} onChange={set("webhookUrl")} />
        <div className="form-text">{id ? "Leave empty to keep the present one." : "Leave empty if the LSP takes no webhooks."}</div>
      </div></div>
      {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
      <button type="submit" className="btn btn-primary" disabled={busy || (!!id && !saved)}>{busy ? "Saving…" : "Save"}</button>
    </form>
  );
};
