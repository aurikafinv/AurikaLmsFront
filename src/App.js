// import { useRoutes } from "react-router-dom";
// import Themeroutes from "./routes/Router";
// import '../src/assets/scss/style.css';

// const App = () => {
//   const routing = useRoutes(Themeroutes);

//   return <div className="dark">{routing}</div>;
// };

// export default App;



import React from "react";
import { useRoutes } from "react-router-dom";
import ThemeRoutes from "./routes/Router";
import './assets/scss/style.css';

const App = () => {
  const routing = useRoutes(ThemeRoutes);
  return <div className="dark">{routing}</div>;
};

export default App;
