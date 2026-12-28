import React from "react";
import { Link } from "react-router-dom";
import ReportTable from "./ReportTable";
import { REPORT } from "./reports";
import { today } from "./format";
import getPrivilegeList from "./PrivilegeList";

const Page = ({ title, action, ...table }) => (
  <>
    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <h1 className="page-title mb-0">{title}</h1>
      {action}
    </div>
    <div className="card"><div className="card-body"><ReportTable {...table} /></div></div>
  </>
);

// The same reports with the columns a daily list needs; Excel has all of them.
const CUSTOMERS = { ...REPORT.customers, columns: ["customer_id", "borrower_name", "application_id", "fintech_name", "pan_number", "mobile_number", "current_city", "create_date"] };
const LOANS = { ...REPORT.loans, columns: ["loan_id", "customer_id", "borrower_name", "application_id", "fintech_name", "loan_amount", "tenure", "roi", "repayment_type", "disbursed_date", "total_outstanding_amount", "dpd", "status"] };
const PAYOUTS = { ...REPORT.disbursal, columns: ["loan_id", "customer_id", "borrower_name", "application_id", "fintech_name", "loan_amount", "disbursal_amt", "disbursal_date", "disbursal_utr", "status"] };
const EMIS = { ...REPORT.fip, columns: ["loan_id", "customer_id", "borrower_name", "mobile_number", "fintech_name", "emi_number", "emi_date", "emi_amount", "pending_emi_amount", "dpd", "emi_status_value"] };
const OVERDUE = { ...REPORT.overdue, columns: ["loan_id", "customer_id", "customer_name", "phone", "fintech_name", "due_date", "overdue_emis", "overdue_principal", "overdue_interest", "overdue_charge", "penal_charge", "bounce_charge", "overdue_amount", "dpd", "loan_class_status"] };
const PAYMENTS = { ...REPORT.payments, columns: ["payment_id", "loan_id", "customer_id", "borrower_name", "fintech_name", "tran_date", "total_payment_amount", "total_principal_settled", "total_interest_settled", "total_fees_settled", "mode", "tran_id", "tran_type_status"] };

export const CustomerList = () => <Page title="Customers" report={CUSTOMERS} />;
export const LoanList = () => <Page title="All loans" report={LOANS} />;
export const DisbursementList = () => (
  <Page title="Disbursement" report={PAYOUTS}
        action={getPrivilegeList().disbursementUpload && <Link className="btn btn-sm btn-primary" to="/DisbursementUpload"><i className="bi bi-upload me-1"></i>Upload payout file</Link>} />
);
export const EmiScheduleList = () => {
  const day = today();
  return <Page title="EMI schedule" report={EMIS} initial={{ fromDate: day, toDate: day }} />;
};
export const OverdueList = () => <Page title="Overdue" report={OVERDUE} />;
export const CollectionList = () => <Page title="Collection" report={PAYMENTS} />;
