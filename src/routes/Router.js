// import { lazy } from "react";
// import { Navigate } from "react-router-dom";

// /****Layouts*****/
// const FullLayout = lazy(() => import("../layouts/FullLayout.js"));

// /***** Pages ****/
// const Login = lazy(() => import("../Login.js"));
// const Starter = lazy(() => import("../Idps/Starter.js"));
// const About = lazy(() => import("../Idps/About.js"));
// const Alerts = lazy(() => import("../Idps/Alerts"));
// const Badges = lazy(() => import("../Idps/Badges"));
// const Buttons = lazy(() => import("../Idps/Buttons"));
// const Cards = lazy(() => import("../Idps/Cards"));
// const Grid = lazy(() => import("../Idps/Grid"));
// const Tables = lazy(() => import("../Idps/Tables"));
// const Forms = lazy(() => import("../Idps/Forms"));
// const Breadcrumbs = lazy(() => import("../Idps/Breadcrumbs"));

// /*****Routes******/

// const ThemeRoutes = [

//    {
//     path: "/login",
//     element: <Login />,
//   },
//   {
//     path: "/",
//     element: <FullLayout />,
//     children: [
//       { path: "/", element: <Navigate to="/starter" /> },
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
// ];

// export default ThemeRoutes;
import { lazy } from "react";
import { Navigate } from "react-router-dom";

/**** Layouts ****/
const FullLayout = lazy(() => import("../layouts/FullLayout.js"));

/***** Pages ****/
const Login = lazy(() => import("../Login.js"));
const Starter = lazy(() => import("../Idps/Starter.js"));
const About = lazy(() => import("../Idps/About.js"));
const Alerts = lazy(() => import("../Idps/Alerts"));
const Badges = lazy(() => import("../Idps/Badges"));
const Buttons = lazy(() => import("../Idps/Buttons"));
const Cards = lazy(() => import("../Idps/Cards"));
const Grid = lazy(() => import("../Idps/Grid"));
const Tables = lazy(() => import("../Idps/Tables"));
const Forms = lazy(() => import("../Idps/Forms"));
const Breadcrumbs = lazy(() => import("../Idps/Breadcrumbs"));

const ThemeRoutes = [
  // Login route
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <FullLayout />,
    children: [
      { path: "/", element: <Navigate to="/login" /> }, // 🔄 Changed to redirect to login
      { path: "/starter", exact: true, element: <Starter /> },
      { path: "/about", exact: true, element: <About /> },
      { path: "/alerts", exact: true, element: <Alerts /> },
      { path: "/badges", exact: true, element: <Badges /> },
      { path: "/buttons", exact: true, element: <Buttons /> },
      { path: "/cards", exact: true, element: <Cards /> },
      { path: "/grid", exact: true, element: <Grid /> },
      { path: "/table", exact: true, element: <Tables /> },
      { path: "/forms", exact: true, element: <Forms /> },
      { path: "/breadcrumbs", exact: true, element: <Breadcrumbs /> },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/login" />,
  },
];


export default ThemeRoutes;
