// import React, { Suspense } from "react";
// // import ReactDOM from "react-dom";
// import {createRoot} from 'react-dom/client';
// import "./assets/scss/style.scss";
// import App from "./App";
// import reportWebVitals from "./reportWebVitals";
// import { HashRouter } from "react-router-dom";
// import Loader from "./layouts/loader/Loader";

// const rootElement = document.getElementById('root');
// const root = createRoot(rootElement);

// root.render(
//   <Suspense fallback={<Loader />}>
//     <HashRouter>
//       <App />
//     </HashRouter>
//   </Suspense>,

//   // document.getElementById("root")
// );

// // If you want to start measuring performance in your app, pass a function
// // to log results (for example: reportWebVitals(console.log))
// // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();



import React, { Suspense } from "react";
import { createRoot } from 'react-dom/client';
import { HashRouter } from "react-router-dom";
import App from "./App";
import Loader from "./layouts/loader/Loader";
import './assets/scss/style.scss';
import reportWebVitals from "./reportWebVitals";

const root = createRoot(document.getElementById('root'));

root.render(
  <Suspense fallback={<Loader/>}>
    <HashRouter>
      <App />
    </HashRouter>
  </Suspense>
);

reportWebVitals();


// import React from "react";
// import ReactDOM from "react-dom/client";
// import { HashRouter } from "react-router-dom"; // <-- use HashRouter
// import App from "./App";
// import './assets/scss/style.css';

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <HashRouter>
//     <App />
//   </HashRouter>
// );

