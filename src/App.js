import { useRoutes } from "react-router-dom";
import Themeroutes from "./routes/Router";
import '../src/assets/scss/style.css';

const App = () => {
  const routing = useRoutes(Themeroutes);

  return <div className="dark">{routing}</div>;
};

export default App;
