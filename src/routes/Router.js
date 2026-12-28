import { lazy } from "react";
import { Navigate } from "react-router-dom";
import ProtectedRoute from "../ProtectedRoute";
import { isLoggedIn } from "../session";

import Dashboard from "../Dashboard";
import Login from "../Login.jsx";
import { CollectionList, CustomerList, DisbursementList, EmiScheduleList, LoanList, OverdueList } from "../aurika/Lists.jsx";
import { CustomerView, LoanView } from "../aurika/Customer.jsx";
import DisbursementUpload from "../aurika/DisbursementUpload.jsx";
import RecordPayment from "../aurika/RecordPayment.jsx";
import PaymentUpload from "../aurika/PaymentUpload.jsx";
import { GrievanceForm, GrievanceList } from "../aurika/Grievances.jsx";
import { LspForm, LspList } from "../aurika/Lsp.jsx";
import WebhookLog from "../aurika/WebhookLog.jsx";
import Reporting from "../aurika/reporting/Reporting.jsx";
import EmployeeList from "../aurika/EmployeeList.jsx";
import EmployeeView from "../aurika/EmployeeView.jsx";
import EmployeeForm from "../aurika/EmployeeForm.jsx";
import Privilege from "../aurika/Privilege.jsx";

const FullLayout = lazy(() => import("../layouts/FullLayout.js"));

// Decided each time it opens, not once before the person has logged in.
const StartPage = () => <Navigate to={isLoggedIn() ? "/Dashboard" : "/Login"} replace />;

const page = (path, element, privilegeKey) => ({
  path,
  element: <ProtectedRoute element={element} privilegeKey={privilegeKey} />,
});

const ThemeRoutes = [
  { path: "/Login", element: <Login /> },
  {
    path: "/",
    element: <ProtectedRoute element={<FullLayout />} />,
    children: [
      { path: "/", element: <StartPage /> },
      page("/Dashboard", <Dashboard />),

      page("/CustomerList", <CustomerList />, "customerTabView"),
      page("/CustomerView", <CustomerView />, "customerDetailsView"),

      page("/LoanList", <LoanList />, "loanTabView"),
      page("/LoanView", <LoanView />, "loanDetailsView"),
      page("/DisbursementList", <DisbursementList />, "disbursementTabView"),
      page("/DisbursementUpload", <DisbursementUpload />, "disbursementUpload"),

      page("/EmiSchedule", <EmiScheduleList />, "todayEmiTabView"),
      page("/OverdueList", <OverdueList />, "overDewTabView"),
      page("/RecordPayment", <RecordPayment />, "paymentEntry"),
      page("/PaymentUpload", <PaymentUpload />, "paymentAdd"),
      page("/Grievances", <GrievanceList />, "grievanceTabView"),
      page("/GrievanceForm", <GrievanceForm />, "grievanceEdit"),
      page("/CollectionList", <CollectionList />, "collectionTabView"),

      page("/Reporting", <Reporting />, "reportingTabView"),

      page("/LspList", <LspList />, "lspTabView"),
      page("/LspForm", <LspForm />, "lspEdit"),
      page("/WebhookLog", <WebhookLog />, "webhookTabView"),

      page("/EmployeeList", <EmployeeList />, "employeeTabView"),
      page("/EmployeeView", <EmployeeView />, "employeeEdit"),
      page("/EmployeeForm", <EmployeeForm />, "addEmployeeTabView"),
      page("/Privilege", <Privilege />, "privilegeTabView"),
    ],
  },
  { path: "*", element: <StartPage /> },
];

export default ThemeRoutes;
