/** A date as DD/MM/YYYY. "2026-01-05" (with or without a time) stays that day; anything unreadable is shown as it came. */
export const fmtDate = (value) => {
  if (value === null || value === undefined || value === "") return "-";
  const day = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return day ? `${day[3]}/${day[2]}/${day[1]}` : String(value);
};

/** Rupees with Indian commas; "-" when there is no number. */
export const inr = (value) =>
  value === null || value === undefined || value === "" || !Number.isFinite(Number(value))
    ? "-"
    : `₹${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

/** The rows of a list answer: the backend sends {message} in place of an empty list. */
export const rowsOf = (res) => (Array.isArray(res?.data) && !(res.data.length === 1 && res.data[0]?.message) ? res.data : []);

const SHORT = /^(id|emi|dpd|gst|cgst|sgst|igst|roi|utr|pan|dob|ifsc|lsp|npa|umrn)$/;

const WORDS = {
  fintech_name: "LSP", fintech_id: "LSP ID", borrower_name: "Customer name", disbursal_amt: "Disbursed amount", overdue_emis: "Overdue EMIs",
  emi_status_value: "EMI status", tran_type_status: "Type", tran_date: "Paid on", tran_id: "Transaction ID", create_date: "Created on",
  total_payment_amount: "Amount paid", total_principal_settled: "Principal", total_interest_settled: "Interest", total_fees_settled: "Charges",
  total_outstanding_amount: "Outstanding", pending_emi_amount: "Pending",
};

/** loan_id as "Loan ID"; the backend's fintech is called LSP on every screen. */
export const label = (column) =>
  WORDS[column] || column.split("_")
    .map((w, i) => (SHORT.test(w) ? w.toUpperCase() : i ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");

const MONEY = /amount|_amt$|principal|interest|charge|fee|gst|outstanding|deduction|settled|demand|income/;

/** A report value by the kind of its column. */
export const show = (column, value) => {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return MONEY.test(column) && !/days|percentage/.test(column) ? inr(value) : String(value);
  return /^\d{4}-\d{2}-\d{2}/.test(value) ? fmtDate(value) : String(value);
};

/** Today in India as yyyy-MM-dd, whatever the computer's own time zone is. */
export const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
