import React from "react";
import { useSearchParams } from "react-router-dom";
import { Container } from "reactstrap";
import brand from "../../config/brand";
import ReportTable from "../ReportTable";
import { GROUPS, REPORT } from "../reports";
import BureauSubmission from "./BureauSubmission";
import "./Reporting.css";

const SHOWN = GROUPS.map((g) => ({ ...g, reports: g.reports.map((r) => REPORT[r.key]) }));
const FIND = Object.fromEntries(SHOWN.flatMap((g) => g.reports.map((r) => [r.key, r])));

const Reporting = () => {
  // The open report is in the address (?report=KEY), so Back and a saved link work.
  const [query, setQuery] = useSearchParams();
  const current = FIND[query.get("report")];

  return (
    <div className="rp-page">
      <Container fluid>
        <div className="rp-header"><div>
          <h1><i className="bi bi-bar-chart-line me-2"></i>{brand.title} Reports</h1>
          <p>See a period on screen, then download it.</p>
        </div></div>
        <section className="rp-content">
          <div className="rp-content-head" style={{ "--rp-c": current?.color || "#525f7f" }}>
            <span className="rp-icon"><i className={`bi ${current?.icon || "bi-grid"}`}></i></span>
            <div><h2>{current?.title || "All reports"}</h2><p>{current?.about || "Choose a report."}</p></div>
            {current && (
              <button type="button" className="btn btn-sm btn-outline-primary ms-auto text-nowrap" onClick={() => setQuery({})}>
                <i className="bi bi-arrow-left me-1"></i>All reports
              </button>
            )}
          </div>
          <div className="rp-content-body">
            {current && (current.file ? <BureauSubmission /> : <ReportTable key={current.key} report={current} />)}
            {!current && SHOWN.map((g) => (
              <React.Fragment key={g.title}>
                <div className="rp-grid-section">{g.title}</div>
                <div className="rp-grid">
                  {g.reports.map((r) => (
                    <button key={r.key} type="button" className="rp-card" style={{ "--rp-c": r.color }} onClick={() => setQuery({ report: r.key })}>
                      <div className="rp-card-top">
                        <span className="rp-icon"><i className={`bi ${r.icon}`}></i></span>
                        <div><div className="rp-item-title">{r.title}</div><div className="rp-card-sub">{r.about}</div></div>
                      </div>
                    </button>
                  ))}
                </div>
              </React.Fragment>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
};

export default Reporting;
