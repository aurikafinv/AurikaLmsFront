// import { useRoutes } from "react-router-dom";
// import Themeroutes from "./routes/Router";
// import '../src/assets/scss/style.css';

// const App = () => {
//   const routing = useRoutes(Themeroutes);

//   return <div className="dark">{routing}</div>;
// };

// export default App;



import React from "react";
import { BrowserRouter, useRoutes } from "react-router-dom";
import Themeroutes from "./routes/Router";
import "../src/assets/scss/style.css";

const AppRoutes = () => {
  const routing = useRoutes(Themeroutes);
  return <div className="dark">{routing}</div>;
};

const App = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
      {console.log("🚀 App rendered at:", new Date().toISOString())}
    </BrowserRouter>
  );
};

export default App;
