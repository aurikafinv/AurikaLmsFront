// import Dashboard from "Dashboard.jsx";
// import Login from "Login.jsx";
// import CollectionList from "peday/CollectionList.jsx";
// import CreditUnderwriting from "peday/CreditUnderWriting.jsx";
// import CustomerList from "peday/CustomerList.jsx";
// import CustomerView from "peday/CustomerView.jsx";
// import DisbursementList from "peday/DisbursementList.jsx";
// import DisbursementView from "peday/DisbursementView.jsx";
// import EmployeeForm from "peday/EmployeeForm.jsx";
// import EmployeeList from "peday/EmployeeList.jsx";
// import EmployeeView from "peday/EmployeeView.jsx";
// import LoanList from "peday/LoanList.jsx";
// import LoanView from "peday/LonaView.jsx";
// import Reporting from "peday/reporting/Reporting.jsx";
// import OverdueList from "peday/OverdueList.jsx";
// import TodayEmiSchedule from "peday/TodayEmiSchedule.jsx";
// import Privilege from "peday/Privilege.jsx";
// import PrivilegeList from "peday/PrivilegeList.jsx";
// import Payment from "peday/Payment.jsx";
// import ProductList from "peday/ProductList.jsx";
// import RejectLoanList from "peday/RejectedLoanList.jsx";
// import AddProduct from "peday/AddProduct.jsx";
// import ProtectedRoute from "./ProtectedRoute";
// import { lazy } from "react";
// import { Navigate } from "react-router-dom";

// const FullLayout = lazy(() => import("../layouts/FullLayout.js"));

// const ThemeRoutes = [
//   {
//     path: "/Login",
//     element: <Login />,
//   },
//   {
//     path: "/",
//     element: <FullLayout />,
//     children: [
//       { path: "/", element: <Navigate to="/Login" /> },

//       // always accessible
//       { path: "/Dashboard", exact: true, element: <Dashboard /> },

//       // protected ones
//       { path: "/CustomerList", exact: true, element: <ProtectedRoute element={<CustomerList />} privilegeKey="customerTabView" /> },
//       { path: "/LoanList", exact: true, element: <ProtectedRoute element={<LoanList />} privilegeKey="loanTabView" /> },
//       { path: "/CollectionList", exact: true, element: <ProtectedRoute element={<CollectionList />} privilegeKey="collectionTabView" /> },
//       { path: "/DisbursementList", exact: true, element: <ProtectedRoute element={<DisbursementList />} privilegeKey="disbursementTabView" /> },
//       { path: "/EmployeeList", exact: true, element: <ProtectedRoute element={<EmployeeList />} privilegeKey="employeeTabView" /> },
//       { path: "/CreditUnderwriting", exact: true, element: <ProtectedRoute element={<CreditUnderwriting />} privilegeKey="creditTabView" /> },
//       { path: "/OverdueList", exact: true, element: <ProtectedRoute element={<OverdueList />} privilegeKey="overDewTabView" /> },
//       { path: "/TodayEmiSchedule", exact: true, element: <ProtectedRoute element={<TodayEmiSchedule />} privilegeKey="todayEmiTabView" /> },
//       { path: "/ProductList", exact: true, element: <ProtectedRoute element={<ProductList />} privilegeKey="productTabView" /> },
//       { path: "/RejectLoanList", exact: true, element: <ProtectedRoute element={<RejectLoanList />} privilegeKey="rejectTabView" /> },
//       { path: "/Payment", exact: true, element: <ProtectedRoute element={<Payment />} privilegeKey="paymentTabView" /> },
//       { path: "/Reporting", exact: true, element: <ProtectedRoute element={<Reporting />} privilegeKey="reportingTabView" /> },

//       // views (if you also want to protect these)
//       { path: "/CustomerView", exact: true, element: <ProtectedRoute element={<CustomerView />} privilegeKey="customerDetailsView" /> },
//       { path: "/LoanView", exact: true, element: <ProtectedRoute element={<LoanView />} privilegeKey="loanDetailsView" /> },
//       { path: "/DisbursementView", exact: true, element: <ProtectedRoute element={<DisbursementView />} privilegeKey="disbursementDetailsView" /> },
//       { path: "/EmployeeView", exact: true, element: <ProtectedRoute element={<EmployeeView />} privilegeKey="employeeEdit" /> },
//       { path: "/EmployeeForm", exact: true, element: <ProtectedRoute element={<EmployeeForm />} privilegeKey="addEmployeeTabView" /> },
      

//       // ONly for admin and super admin
//       { path: "/Privilege", exact: true, element: <ProtectedRoute element={<Privilege />} privilegeKey="privilegeTabView" /> },
      

//       // add product
//       { path: "/AddProduct", exact: true, element: <ProtectedRoute element={<AddProduct />} privilegeKey="addProductView" /> },
//     ],
//   },
// ];

// export default ThemeRoutes;
// // const ThemeRoutes = [

// //    {
// //     path: "/login",
// //     element: <Login />,
// //   },
// //   {
// //     path: "/",
// //     element: <FullLayout />,
// //     children: [
// //       { path: "/", element: <Navigate to="/Login" /> },
// //       { path: "/Dashboard", exact: true, element: <Dashboard /> },
// //       { path: "/CustomerList", exact: true, element: <CustomerList /> },
// //       { path: "/LoanList", exact: true, element: <LoanList /> },
// //       { path: "/CollectionList", exact: true, element: <CollectionList /> },
// //       { path: "/EmployeeView", exact: true, element: <EmployeeView /> },
// //       { path: "/DisbursementList", exact: true, element: <DisbursementList /> },
// //       { path: "/EmployeeList", exact: true, element: <EmployeeList /> },
// //       { path: "/CreditUnderwriting", exact: true, element: <CreditUnderwriting /> },
// //       { path: "/OverdueList", exact: true, element: <OverdueList /> },
// //       { path: "/TodayEmiSchedule", exact: true, element: <TodayEmiSchedule/> },
// //       { path: "/ProductList", exact: true, element: <ProductList /> },
// //       { path: "/RejectLoanList", exact: true, element: <RejectLoanList /> },
// //       { path: "/CustomerView", exact: true, element: <CustomerView /> },
// //       { path: "/LoanView", exact: true, element: <LoanView /> },
// //       { path: "/DisbursementView", exact: true, element: <DisbursementView /> },
// //       { path: "/EmployeeForm", exact: true, element: <EmployeeForm /> },
// //       { path: "/Privilege", exact: true, element: <Privilege /> },
// //       // { path: "/PrivilegeList", exact: true, element: <PrivilegeList /> },
// //       { path: "/AddProduct", exact: true, element: <AddProduct /> },
// //     ],
// //   },
// // ];

// // export default ThemeRoutes;


// import { lazy } from "react";
// import { Navigate } from "react-router-dom";
// import ProtectedRoute from "../ProtectedRoute";
// import Dashboard from "../peday/Dashboard.jsx";
// import Login from "../peday/Login.jsx";

// // Lazy load layout
// const FullLayout = lazy(() => import("../layouts/FullLayout.js"));


// import { lazy } from "react";
// import { Navigate } from "react-router-dom";
// import ProtectedRoute from "../ProtectedRoute";

// // All peday components
// import Dashboard from "../Dashboard";
// import Login from "../Login.jsx";
// import CustomerList from "../peday/CustomerList.jsx";
// import LoanList from "../peday/LoanList.jsx";
// import CollectionList from "../peday/CollectionList.jsx";
// import DisbursementList from "../peday/DisbursementList.jsx";
// import EmployeeList from "../peday/EmployeeList.jsx";
// import CreditUnderwriting from "../peday/CreditUnderWriting.jsx";
// import OverdueList from "../peday/OverdueList.jsx";
// import TodayEmiSchedule from "../peday/TodayEmiSchedule.jsx";
// import ProductList from "../peday/ProductList.jsx";
// import RejectLoanList from "../peday/RejectedLoanList.jsx";
// import Payment from "../peday/Payment.jsx";
// import Reporting from "../peday/reporting/Reporting.jsx";
// import CustomerView from "../peday/CustomerView.jsx";
// import LoanView from "../peday/LonaView.jsx";
// import DisbursementView from "../peday/DisbursementView.jsx";
// import EmployeeView from "../peday/EmployeeView.jsx";
// import EmployeeForm from "../peday/EmployeeForm.jsx";
// import Privilege from "../peday/Privilege.jsx";
// import AddProduct from "../peday/AddProduct.jsx";

// // Lazy load layout
// const FullLayout = lazy(() => import("../layouts/FullLayout.js"));


// const ThemeRoutes = [
//   { path: "/Login", element: <Login /> },
//   {
//     path: "/",
//     element: <FullLayout />,
//     children: [
//       { path: "/", element: <Navigate to="/Dashboard" /> },
//       { path: "/Dashboard", element: <Dashboard /> },

//       // Protected Routes
//       { path: "/CustomerList", element: <ProtectedRoute element={<CustomerList />} privilegeKey="customerTabView" /> },
//       { path: "/LoanList", element: <ProtectedRoute element={<LoanList />} privilegeKey="loanTabView" /> },
//       { path: "/CollectionList", element: <ProtectedRoute element={<CollectionList />} privilegeKey="collectionTabView" /> },
//       { path: "/DisbursementList", element: <ProtectedRoute element={<DisbursementList />} privilegeKey="disbursementTabView" /> },
//       { path: "/EmployeeList", element: <ProtectedRoute element={<EmployeeList />} privilegeKey="employeeTabView" /> },
//       { path: "/CreditUnderwriting", element: <ProtectedRoute element={<CreditUnderwriting />} privilegeKey="creditTabView" /> },
//       { path: "/OverdueList", element: <ProtectedRoute element={<OverdueList />} privilegeKey="overDewTabView" /> },
//       { path: "/TodayEmiSchedule", element: <ProtectedRoute element={<TodayEmiSchedule />} privilegeKey="todayEmiTabView" /> },
//       { path: "/ProductList", element: <ProtectedRoute element={<ProductList />} privilegeKey="productTabView" /> },
//       { path: "/RejectLoanList", element: <ProtectedRoute element={<RejectLoanList />} privilegeKey="rejectTabView" /> },
//       { path: "/Payment", element: <ProtectedRoute element={<Payment />} privilegeKey="paymentTabView" /> },
//       { path: "/Reporting", element: <ProtectedRoute element={<Reporting />} privilegeKey="reportingTabView" /> },

//       // Detail views
//       { path: "/CustomerView", element: <ProtectedRoute element={<CustomerView />} privilegeKey="customerDetailsView" /> },
//       { path: "/LoanView", element: <ProtectedRoute element={<LoanView />} privilegeKey="loanDetailsView" /> },
//       { path: "/DisbursementView", element: <ProtectedRoute element={<DisbursementView />} privilegeKey="disbursementDetailsView" /> },
//       { path: "/EmployeeView", element: <ProtectedRoute element={<EmployeeView />} privilegeKey="employeeEdit" /> },
//       { path: "/EmployeeForm", element: <ProtectedRoute element={<EmployeeForm />} privilegeKey="addEmployeeTabView" /> },

//       // Admin Only
//       { path: "/Privilege", element: <ProtectedRoute element={<Privilege />} privilegeKey="privilegeTabView" /> },
//       { path: "/AddProduct", element: <ProtectedRoute element={<AddProduct />} privilegeKey="addProductView" /> },
//     ],
//   },
// ];

// export default ThemeRoutes;


import { lazy } from "react";
import { Navigate } from "react-router-dom";
import ProtectedRoute from "../ProtectedRoute";

// All peday components
import Dashboard from "../Dashboard";
import Login from "../Login.jsx";
import CustomerList from "../peday/CustomerList.jsx";
import LoanList from "../peday/LoanList.jsx";
import CollectionList from "../peday/CollectionList.jsx";
import DisbursementList from "../peday/DisbursementList.jsx";
import EmployeeList from "../peday/EmployeeList.jsx";
import CreditUnderwriting from "../peday/CreditUnderWriting.jsx";
import OverdueList from "../peday/OverdueList.jsx";
import TodayEmiSchedule from "../peday/TodayEmiSchedule.jsx";
import ProductList from "../peday/ProductList.jsx";
import RejectLoanList from "../peday/RejectedLoanList.jsx";
import Payment from "../peday/Payment.jsx";
import Reporting from "../peday/reporting/Reporting.jsx";
import PayoutRequest from "../peday/PayoutRequest.jsx";
import CustomerView from "../peday/CustomerView.jsx";
import LoanView from "../peday/LonaView.jsx";
import DisbursementView from "../peday/DisbursementView.jsx";
import EmployeeView from "../peday/EmployeeView.jsx";
import EmployeeForm from "../peday/EmployeeForm.jsx";
import Privilege from "../peday/Privilege.jsx";
import AddProduct from "../peday/AddProduct.jsx";
import Blocked from "../peday/default/Blocked.jsx";
import RuleEngine from "../peday/RuleEngine.jsx";
import BreRulesList from "../peday/BreRulesList.jsx";
import RejectSummary from "../peday/RejectSummary.jsx"; 
import SoftApprovalList from "../peday/SoftApprovalList.jsx"; 
import BreButton from "../layouts/loader/BreButton.jsx"; 





// Lazy load layout
const FullLayout = lazy(() => import("../layouts/FullLayout.js"));

// Helper function to check if user is logged in
const isLoggedIn = () => !!localStorage.getItem("authToken");

const ThemeRoutes = [
  { path: "/Login", element: <Login /> },
  {
    path: "/",
    element: <FullLayout />,
    children: [
      // Root redirect depends on login status
      { path: "/", element: <Navigate to={isLoggedIn() ? "/Dashboard" : "/Login"} replace /> },
      { path: "/Dashboard", element: <ProtectedRoute element={<Dashboard />} /> },

      // Protected Routes
      { path: "/CustomerList", element: <ProtectedRoute element={<CustomerList />} privilegeKey="customerTabView" /> },
      { path: "/LoanList", element: <ProtectedRoute element={<LoanList />} privilegeKey="loanTabView" /> },
      { path: "/CollectionList", element: <ProtectedRoute element={<CollectionList />} privilegeKey="collectionTabView" /> },
      { path: "/DisbursementList", element: <ProtectedRoute element={<DisbursementList />} privilegeKey="disbursementTabView" /> },
      { path: "/EmployeeList", element: <ProtectedRoute element={<EmployeeList />} privilegeKey="employeeTabView" /> },
      { path: "/CreditUnderwriting", element: <ProtectedRoute element={<CreditUnderwriting />} privilegeKey="creditTabView" /> },
      { path: "/OverdueList", element: <ProtectedRoute element={<OverdueList />} privilegeKey="overDewTabView" /> },
      { path: "/TodayEmiSchedule", element: <ProtectedRoute element={<TodayEmiSchedule />} privilegeKey="todayEmiTabView" /> },
      { path: "/ProductList", element: <ProtectedRoute element={<ProductList />} privilegeKey="productTabView" /> },
      { path: "/RejectLoanList", element: <ProtectedRoute element={<RejectLoanList />} privilegeKey="rejectTabView" /> },
      { path: "/Payment", element: <ProtectedRoute element={<Payment />} privilegeKey="paymentTabView" /> },
      { path: "/Reporting", element: <ProtectedRoute element={<Reporting />} privilegeKey="reportingTabView" /> },
      { path: "/PayoutRequest", element: <ProtectedRoute element={<PayoutRequest />} privilegeKey="payoutRequestTabView" /> },
     // Inside ThemeRoutes children
      { path: "/Blocked", element: <ProtectedRoute element={<Blocked />} privilegeKey="blockTabView"/> },

      // Detail views
      { path: "/CustomerView", element: <ProtectedRoute element={<CustomerView />} privilegeKey="customerDetailsView" /> },
      { path: "/LoanView", element: <ProtectedRoute element={<LoanView />} privilegeKey="loanDetailsView" /> },
      { path: "/DisbursementView", element: <ProtectedRoute element={<DisbursementView />} privilegeKey="disbursementDetailsView" /> },
      { path: "/EmployeeView", element: <ProtectedRoute element={<EmployeeView />} privilegeKey="employeeEdit" /> },
      { path: "/EmployeeForm", element: <ProtectedRoute element={<EmployeeForm />} privilegeKey="addEmployeeTabView" /> },
      { path: "/RuleEngine", element: <ProtectedRoute element={<RuleEngine />} privilegeKey="creditTabView" /> },
      { path: "/BreRulesList", element: <ProtectedRoute element={<BreRulesList />} privilegeKey="creditTabView" /> },
     { path: "/RejectSummary", element: <ProtectedRoute element={<RejectSummary />} privilegeKey="rejectTabView" /> }, 
     { path: "/SoftApprovalList", element: <ProtectedRoute element={<SoftApprovalList />} privilegeKey="creditTabView" /> },




      // Admin Only
      { path: "/Privilege", element: <ProtectedRoute element={<Privilege />} privilegeKey="privilegeTabView" /> },
      { path: "/AddProduct", element: <ProtectedRoute element={<AddProduct />} privilegeKey="addProductView" /> },
      { path: "/BreButton", element: <ProtectedRoute element={<BreButton />} privilegeKey="breButtonView" /> },

    ],
  },
];

export default ThemeRoutes;
