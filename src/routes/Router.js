import Dashboard from "Dashboard.jsx";
import CollectionList from "peday/CollectionList.jsx";
import CreditUnderwriting from "peday/CreditUnderWriting.jsx";
import CustomerList from "peday/CustomerList.jsx";
import CustomerView from "peday/CustomerView.jsx";
import DisbursementList from "peday/DisbursementList.jsx";
import DisbursementView from "peday/DisbursementView.jsx";
import EmployeeForm from "peday/EmployeeForm.jsx";
import EmployeeList from "peday/EmployeeList.jsx";
import LoanList from "peday/LoanList.jsx";
import LoanView from "peday/LonaView.jsx";
import OverdueList from "peday/OverdueList.jsx";
import Privilege from "peday/Privilege.jsx";
import ProductList from "peday/ProductList.jsx";
import RejectLoanList from "peday/RejectedLoanList.jsx";
import { lazy } from "react";
import { Navigate } from "react-router-dom";

/****Layouts*****/
const FullLayout = lazy(() => import("../layouts/FullLayout.js"));

/***** Pages ****/
// const Login = lazy(() => import("../Login.js"));
// const Starter = lazy(() => import("../peday/default/Starter.js"));
// const About = lazy(() => import("../peday/default/About.js"));
// const Alerts = lazy(() => import("../peday/default/Alerts.js"));
// const Badges = lazy(() => import("../peday/default/Badges.js"));
// const Buttons = lazy(() => import("../peday/default/Buttons.js"));
// const Cards = lazy(() => import("../peday/default/Cards.js"));
// const Grid = lazy(() => import("../peday/default/Grid.js"));
// const Tables = lazy(() => import("../peday/default/Tables.js"));
// const Forms = lazy(() => import("../peday/default/Forms.js"));
// const Breadcrumbs = lazy(() => import("../peday/default/Breadcrumbs.js"));

/*****Routes******/

const ThemeRoutes = [

  //  {
  //   path: "/login",
  //   element: <Login />,
  // },
  {
    path: "/",
    element: <FullLayout />,
    children: [
      { path: "/", element: <Navigate to="/Login" /> },
      { path: "/Dashboard", exact: true, element: <Dashboard /> },
      // { path: "/about", exact: true, element: <About /> },
      // { path: "/alerts", exact: true, element: <Alerts /> },
      // { path: "/badges", exact: true, element: <Badges /> },
      // { path: "/buttons", exact: true, element: <Buttons /> },
      // { path: "/cards", exact: true, element: <Cards /> },
      // { path: "/grid", exact: true, element: <Grid /> },
      // { path: "/table", exact: true, element: <Tables /> },
      // { path: "/forms", exact: true, element: <Forms /> },
      { path: "/CustomerList", exact: true, element: <CustomerList /> },
      { path: "/LoanList", exact: true, element: <LoanList /> },
      { path: "/CollectionList", exact: true, element: <CollectionList /> },
      { path: "/DisbursementList", exact: true, element: <DisbursementList /> },
      { path: "/EmployeeList", exact: true, element: <EmployeeList /> },
      { path: "/CreditUnderwriting", exact: true, element: <CreditUnderwriting /> },
      { path: "/OverdueList", exact: true, element: <OverdueList /> },
      { path: "/ProductList", exact: true, element: <ProductList /> },
      { path: "/RejectLoanList", exact: true, element: <RejectLoanList /> },
      { path: "/CustomerView", exact: true, element: <CustomerView /> },
      { path: "/LoanView", exact: true, element: <LoanView /> },
      { path: "/DisbursementView", exact: true, element: <DisbursementView /> },
      { path: "/EmployeeForm", exact: true, element: <EmployeeForm /> },
       { path: "/Privilege", exact: true, element: <Privilege /> },
      // { path: "/breadcrumbs", exact: true, element: <Breadcrumbs /> },
    ],
  },
];

export default ThemeRoutes;


// import { lazy } from "react";
// import { Navigate } from "react-router-dom";

// /**** Layouts ****/
// const FullLayout = lazy(() => import("../layouts/FullLayout.js"));

// /***** Pages ****/
// const Login = lazy(() => import("../Login.js"));
// const Starter = lazy(() => import("../peday/Starter.js"));
// const About = lazy(() => import("../peday/About.js"));
// const Alerts = lazy(() => import("../peday/Alerts"));
// const Badges = lazy(() => import("../peday/Badges"));
// const Buttons = lazy(() => import("../peday/Buttons"));
// const Cards = lazy(() => import("../peday/Cards"));
// const Grid = lazy(() => import("../peday/Grid"));
// const Tables = lazy(() => import("../peday/Tables"));
// const Forms = lazy(() => import("../peday/Forms"));
// const Breadcrumbs = lazy(() => import("../peday/Breadcrumbs"));

// const ThemeRoutes = [
//   // Login route
//   {
//     path: "/login",
//     element: <Login />,
//   },
//   {
//     path: "/",
//     element: <FullLayout />,
//     children: [
//       { path: "/", element: <Navigate to="/login" /> }, // 🔄 Changed to redirect to login
//       { path: "/starter", exact: true, element: <Starter /> },
//       { path: "/about", exact: true, element: <About /> },
//       { path: "/alerts", exact: true, element: <Alerts /> },
//       { path: "/badges", exact: true, element: <Badges /> },
//       { path: "/buttons", exact: true, element: <Buttons /> },
//       { path: "/cards", exact: true, element: <Cards /> },
//       { path: "/grid", exact: true, element: <Grid /> },
//       { path: "/table", exact: true, element: <Tables /> },
//       { path: "/forms", exact: true, element: <Forms /> },
//       { path: "/breadcrumbs", exact: true, element: <Breadcrumbs /> },
//     ],
//   },
//   {
//     path: "*",
//     element: <Navigate to="/login" />,
//   },
// ];


// export default ThemeRoutes;
