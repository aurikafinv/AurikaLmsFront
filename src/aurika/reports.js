// Every report of the backend. The screens and the Reports page both read them from here.
const IDS = ["applicationId", "loanId", "customerId", "fintechId"];
const DATES = ["fromDate", "toDate"];
const ALL = [...DATES, ...IDS];
const TODAY = "Without a date or an ID this shows today only.";

const status = (options, label = "Status") => ({ name: "status", label, options });
const LOAN = status([[0, "Pending"], [1, "Approved"], [2, "Disbursed"], [3, "Closed"], [4, "Refund"], [5, "Rejected"]]);
const PAYOUT = status([[4, "Pending"], [5, "Success"], [6, "Failed"]]);
const EMI = status([[1, "Pending"], [2, "Due"], [3, "Overdue"], [4, "Paid"], [5, "Foreclosed"], [6, "Settled"], [8, "Closed"]]);
const PAYMENT = status([[1, "Payment"], [2, "Refund"], [3, "Rolled back"]]);
const CHARGE = status([[1, "Unpaid"], [2, "Part paid"], [3, "Cleared"]]);
const LATE = [[1, "SMA-0 (1-30 days)"], [2, "SMA-1 (31-60 days)"], [3, "SMA-2 (61-90 days)"], [4, "NPA (over 90 days)"]];
const AADHAAR = status([[1, "Verified"], [0, "Not verified"]]);
/** The status of the loans that are counted. */
export const PAID_OUT = status([[2, "Disbursed"], [3, "Closed"]], "Loan status");

const BUCKET = { name: "dpdBucket", label: "Days late", options: ["0-7", "8-30", "31-60", "61-90", "91-180", "181-360", "361+"].map((b) => [b, b]) };
const FEE = { name: "feeType", label: "Charge", options: [[9, "Overdue charge"], [10, "Penal charge"], [8, "Bounce charge"]] };

/** What the Reports page shows. A report with file: true is a file for others and has its own page. */
export const GROUPS = [
  { title: "Loans", icon: "bi-cash", color: "#0b2644", reports: [
    { key: "loans", title: "Loan Report", about: "Terms, payout, fees and what is still owed on every loan.", path: "/reporting/loan_summary", filters: ALL, choices: [LOAN],
      note: "The dates are disbursal dates; with status Closed they are closing dates." },
  ] },
  { title: "EMI and collection", icon: "bi-calendar-check", color: "#1e7145", reports: [
    { key: "fip", title: "EMI Schedule (FIP)", about: "Every EMI with its status and what is pending.", path: "/reporting/fip", filters: ALL, choices: [EMI], note: TODAY },
    { key: "payments", title: "Payment Summary", about: "Payments and how they were settled.", path: "/reporting/payment-summary", filters: [...ALL, "tranId"], choices: [PAYMENT], note: TODAY },
    { key: "efficiency", title: "Collection Efficiency", about: "Due against collected, month by month.", path: "/api/report/collection-efficiency", filters: ["fintechId", "loanId"], choices: [PAID_OUT] },
  ] },
  { title: "Outstanding, overdue and charges", icon: "bi-exclamation-circle", color: "#a83232", reports: [
    { key: "lsp", title: "LSP Outstanding", about: "Outstanding, overdue and NPA of each LSP.", path: "/lspOutstandingReport", filters: ["fintechId"], choices: [PAID_OUT] },
    { key: "overdue", title: "Overdue Report", about: "Loans with late EMIs and their charges.", path: "/overdueReport/emi", filters: ALL, choices: [status(LATE)] },
    { key: "dpd", title: "DPD Buckets", about: "Running loans by days late.", path: "/report/dpd-bucket", filters: IDS, choices: [BUCKET, status([[0, "Standard (not late)"], ...LATE])] },
    { key: "fee", title: "Fee Report", about: "Overdue, penal and bounce charges made.", path: "/reporting/fee", filters: ALL, choices: [CHARGE], note: TODAY },
    { key: "feebreakup", title: "Fee Breakup with GST", about: "The GST inside each charge.", path: "/reporting/fee_breakup", filters: ALL, choices: [FEE, CHARGE] },
  ] },
  { title: "KYC", icon: "bi-person-vcard", color: "#5b4b8a", reports: [
    { key: "aadhaar", title: "Aadhaar Checks", about: "Aadhaar KYC results.", path: "/reporting/okycSearch", filters: ALL, choices: [AADHAAR], note: TODAY },
  ] },
  { title: "Bureau", icon: "bi-file-earmark-arrow-up", color: "#5b4b8a", reports: [
    { key: "bureau", title: "Bureau Report", about: "The monthly file for the credit bureau, in its own format.", file: true },
  ] },
];

/** Lists that have a screen of their own and are not on the Reports page. */
const SCREENS = {
  customers: { key: "customers", title: "Customers", path: "/reporting/customer_summary", filters: [...DATES, "customerId", "panNumber", "mobileNumber", "applicationId", "fintechId"] },
  disbursal: { key: "disbursal", title: "Disbursement", path: "/reporting/filter", filters: ALL, choices: [PAYOUT] },
};

export const REPORT = {
  ...SCREENS,
  ...Object.fromEntries(GROUPS.flatMap((g) => g.reports.map((r) => [r.key, { ...r, icon: g.icon, color: g.color }]))),
};
