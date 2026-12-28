import { lazy } from "react";
import { Navigate } from "react-router-dom";
import ProtectedRoute from "../ProtectedRoute";
import { isLoggedIn } from "../session";

import Dashboard from "../Dashboard";
import Login from "../Login.jsx";
import CustomerList from "../aurika/CustomerList.jsx";
import CustomerView from "../aurika/CustomerView.jsx";
import LoanList from "../aurika/LoanList.jsx";
import LoanView from "../aurika/LonaView.jsx";
import DisbursementList from "../aurika/DisbursementList.jsx";
import DisbursementView from "../aurika/DisbursementView.jsx";
import PayoutRequest from "../aurika/PayoutRequest.jsx";
import CollectionList from "../aurika/CollectionList.jsx";
import OverdueList from "../aurika/OverdueList.jsx";
import TodayEmiSchedule from "../aurika/TodayEmiSchedule.jsx";
import Payment from "../aurika/Payment.jsx";
import CreditUnderwriting from "../aurika/CreditUnderWriting.jsx";
import RuleEngine from "../aurika/RuleEngine.jsx";
import BreRulesList from "../aurika/BreRulesList.jsx";
import SoftApprovalList from "../aurika/SoftApprovalList.jsx";
import RejectLoanList from "../aurika/RejectedLoanList.jsx";
import RejectSummary from "../aurika/RejectSummary.jsx";
import Blocked from "../aurika/Blocked.jsx";
import ProductList from "../aurika/ProductList.jsx";
import AddProduct from "../aurika/AddProduct.jsx";
import Reporting from "../aurika/reporting/Reporting.jsx";
import EmployeeList from "../aurika/EmployeeList.jsx";
import EmployeeView from "../aurika/EmployeeView.jsx";
import EmployeeForm from "../aurika/EmployeeForm.jsx";
import Privilege from "../aurika/Privilege.jsx";
import BreButton from "../layouts/loader/BreButton.jsx";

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

      // Customers and credit
      page("/CustomerList", <CustomerList />, "customerTabView"),
      page("/CustomerView", <CustomerView />, "customerDetailsView"),
      page("/CreditUnderwriting", <CreditUnderwriting />, "creditTabView"),
      page("/RuleEngine", <RuleEngine />, "creditTabView"),
      page("/BreRulesList", <BreRulesList />, "creditTabView"),
      page("/SoftApprovalList", <SoftApprovalList />, "creditTabView"),
      page("/BreButton", <BreButton />, "breButtonView"),
      page("/RejectLoanList", <RejectLoanList />, "rejectTabView"),
      page("/RejectSummary", <RejectSummary />, "rejectTabView"),
      page("/Blocked", <Blocked />, "blockTabView"),

      // Loans and payouts
      page("/LoanList", <LoanList />, "loanTabView"),
      page("/LoanView", <LoanView />, "loanDetailsView"),
      page("/DisbursementList", <DisbursementList />, "disbursementTabView"),
      page("/DisbursementView", <DisbursementView />, "disbursementDetailsView"),
      page("/PayoutRequest", <PayoutRequest />, "payoutRequestTabView"),
      page("/ProductList", <ProductList />, "productTabView"),
      page("/AddProduct", <AddProduct />, "addProductView"),

      // EMI and collection
      page("/TodayEmiSchedule", <TodayEmiSchedule />, "todayEmiTabView"),
      page("/OverdueList", <OverdueList />, "overDewTabView"),
      page("/CollectionList", <CollectionList />, "collectionTabView"),
      page("/Payment", <Payment />, "paymentTabView"),

      page("/Reporting", <Reporting />, "reportingTabView"),

      // Settings
      page("/EmployeeList", <EmployeeList />, "employeeTabView"),
      page("/EmployeeView", <EmployeeView />, "employeeEdit"),
      page("/EmployeeForm", <EmployeeForm />, "addEmployeeTabView"),
      page("/Privilege", <Privilege />, "privilegeTabView"),
    ],
  },
  { path: "*", element: <StartPage /> },
];

export default ThemeRoutes;
