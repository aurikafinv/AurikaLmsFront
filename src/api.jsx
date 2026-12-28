import config from "./config/config";

const baseUrl = config.API_BASE_URL;

/** The full address of a backend path. */
export const api = (path) => `${baseUrl}${path}`;

export const URL = {
  USER_LOGIN: api("/login/loginUser"),
  EMPLOYEE_LIST: api("/login/employees"),
  EDIT_EMPLOYEE: api("/login/updateUserFields"),
  CREATE_EMPLOYEE: api("/login/create"),
  GET_USER_LIST: api("/login/users"),
  ASSIGN_BULK_PRIVILEGE: api("/login/assign_bulk_privilege"),

  GET_PRIVILEGE_LIST: api("/privilege/get_all"),
  USER_PRIVILEGE: api("/privilege/get_user_privilege"),
  SET_TITLE: api("/privilege/add_title"),
  SET_SUBTITLE: api("/privilege/add_subtitle"),
  UPDATE_USER_PRIVILEGE: api("/privilege/update_privilege"),

  LSP_LIST: api("/lsp/list"),
  LSP_GET: api("/lsp/getByFintechId"),
  LSP_ADD: api("/lsp/add"),
  LSP_UPDATE: api("/lsp/update"),
  LSP_STATUS: api("/lsp/update_status"),
  WEBHOOK_LOG: api("/webhook/get"),
  DISBURSEMENT_UPLOAD: api("/lsp/disbursement/upload"),

  PAYMENT_DUE: api("/payment/due"),
  PAYMENT_LIST: api("/payment/list"),
  PAYMENT_PREVIEW: api("/payment/preview"),
  PAYMENT_ADD: api("/payment/add"),
  PAYMENT_UPLOAD: api("/payment/upload"),
  PAYMENT_ROLLBACK: api("/payment/rollback"),
  PAYMENT_APPLY_EXTRA: api("/payment/apply-extra"),
  PAYMENT_REFUND_EXTRA: api("/payment/refund-extra"),
  FORECLOSE: api("/loan-closure/foreclose"),
  SETTLE: api("/loan-closure/settle"),
  RECEIPT_PDF: api("/payment/receipt"),
  NOC_PDF: api("/noc"),
  STATEMENT_PDF: api("/loan-statement"),
  COMMENTS: api("/comment/get"),
  COMMENT_ADD: api("/comment/add"),
  GRIEVANCE_ADD: api("/grievance/create"),
  GRIEVANCE_UPDATE: api("/grievance/update"),

  OVERDUE_CHARGE: api("/emiCharges/overdueCharge"),
  BOUNCE_CHARGE: api("/emiCharges/bounceCharge"),
  PENAL_CHARGE: api("/emiCharges/penalCharges"),
  CIBIL_PDF: api("/cibil/generate"),
  EXPERIAN_PDF: api("/experian/generate"),

  CUSTOMER_DETAILS: api("/customer/details"),
  CUSTOMER_IDENTITY: api("/customer/identity"),
  CUSTOMER_UPDATE: api("/customer/update"),
  SIGNED_PAPER: api("/customer/signed-paper"),
  CUSTOMERS: api("/reporting/customer_summary"),
  LOANS: api("/reporting/loan_summary"),
  DISBURSALS: api("/reporting/filter"),
  PORTFOLIO: api("/reporting/portfolio"),
  COLLECTION_SUMMARY: api("/reporting/collection-summary"),
  OVERDUE: api("/overdueReport/emi"),
  DASHBOARD_ANALYTICS: api("/dashboard/analytics"),
  DASHBOARD_DUE: api("/dashboard/due"),
  DASHBOARD_OVERDUE: api("/dashboard/overdue"),
  DASHBOARD_PARTNERS: api("/dashboard/partner-breakdown"),
  BUREAU_FILES: api("/bureauReport/all"),
};
