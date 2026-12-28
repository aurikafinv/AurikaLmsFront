import { useSearchParams } from "react-router-dom";
import { Container } from "reactstrap";
import brand from "../../config/brand";
import DisbursalReporting from "./DisbursalReporting";
import CollectionReporting from "./CollectionReporting";
import "./Reporting.css";

const REPORTS = [
  { key: "disbursal", title: "Disbursal Report", icon: "bi-send-check", color: "#0b2644",
    about: "Loans disbursed in a period with charges, bank and borrower details.", Component: DisbursalReporting },
  { key: "collection", title: "Collection Report", icon: "bi-wallet2", color: "#1e7145",
    about: "Payments received and their split into principal, interest and fees.", Component: CollectionReporting },
];

const Reporting = () => {
  // The open report is in the address (?report=KEY), so Back and a saved link work.
  const [query, setQuery] = useSearchParams();
  const current = REPORTS.find((r) => r.key === query.get("report"));

  return (
    <div className="rp-page">
      <Container fluid>
        <div className="rp-header">
          <div>
            <h1><i className="bi bi-bar-chart-line me-2"></i>{brand.title} Reports</h1>
            <p>See a period on screen, then download it.</p>
          </div>
        </div>

        <section className="rp-content">
          <div className="rp-content-head" style={{ "--rp-c": current?.color || "#525f7f" }}>
            <span className="rp-icon"><i className={`bi ${current?.icon || "bi-grid"}`}></i></span>
            <div>
              <h2>{current?.title || "All reports"}</h2>
              <p>{current?.about || "Choose a report."}</p>
            </div>
            {current && (
              <button type="button" className="btn btn-sm btn-outline-primary ms-auto text-nowrap" onClick={() => setQuery({})}>
                <i className="bi bi-arrow-left me-1"></i>All reports
              </button>
            )}
          </div>
          <div className="rp-content-body">
            {current ? <current.Component /> : (
              <div className="rp-grid">
                {REPORTS.map((r) => (
                  <div key={r.key} className="rp-card" style={{ "--rp-c": r.color }}>
                    <div className="rp-card-top">
                      <span className="rp-icon"><i className={`bi ${r.icon}`}></i></span>
                      <div>
                        <div className="rp-item-title">{r.title}</div>
                        <div className="rp-card-sub">{r.about}</div>
                      </div>
                    </div>
                    <div className="rp-card-actions">
                      <button type="button" className="btn btn-sm btn-primary" onClick={() => setQuery({ report: r.key })}>Open</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </Container>
    </div>
  );
};

export default Reporting;
