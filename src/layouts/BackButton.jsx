import { useNavigate } from "react-router-dom";

const WAIT_MS = 400;

/** The back arrow of every page: the page before this one, or `home` when there is none (a page opened in a new tab). */
const BackButton = ({ home }) => {
  const navigate = useNavigate();
  const back = () => {
    if (window.history.length < 2) { navigate(home); return; }
    // The browser does not say whether it is at its first page: then nothing happens and `home` opens.
    const signs = ["popstate", "beforeunload"];
    const stop = () => { clearTimeout(timer); signs.forEach((s) => window.removeEventListener(s, stop)); };
    const timer = setTimeout(() => { stop(); navigate(home); }, WAIT_MS);
    signs.forEach((s) => window.addEventListener(s, stop));
    navigate(-1);
  };
  return (
    <button type="button" className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1" title="Back to the page before" onClick={back}>
      <i className="bi bi-arrow-left"></i><span>Back</span>
    </button>
  );
};

export default BackButton;
