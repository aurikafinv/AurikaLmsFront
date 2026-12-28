import React, { Suspense } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import Loader from "./layouts/loader/Loader";
import "./assets/scss/style.scss";
import "./assets/modern.css";
import "./assets/aurika-theme.css";
import reportWebVitals from "./reportWebVitals";

const root = createRoot(document.getElementById("root"));

// HashRouter: the backend's payout e-mail links to "#/payoutrequest".
root.render(
  <Suspense fallback={<Loader />}>
    <HashRouter>
      <App />
    </HashRouter>
  </Suspense>
);

reportWebVitals();
