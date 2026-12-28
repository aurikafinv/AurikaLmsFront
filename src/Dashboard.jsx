import React, { useCallback, useEffect, useState } from "react";
import { Button, Card, CardBody, Col, Row } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { URL } from "./api";
import axiosInstance from "./request";
import { fmtDate, inr, rowsOf } from "./aurika/format";
import getPrivilegeList from "./aurika/PrivilegeList";

const Kpi = ({ label, value, hint, onClick }) => {
  const body = (
    <div className="min-w-0 text-start">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value ?? "—"}</div>
      {hint ? <div className="kpi-hint">{hint}</div> : null}
    </div>
  );
  return onClick ? <button type="button" className="kpi clickable w-100" onClick={onClick}>{body}</button> : <div className="kpi">{body}</div>;
};

const sum = (partners, key) => partners?.reduce((total, p) => total + Number(p[key] || 0), 0);
const MOST = 1000; // rows the backend gives at once

const Dashboard = () => {
  const navigate = useNavigate();
  // undefined = not allowed, or it failed: shown as "—", never as 0.
  const [data, setData] = useState({});
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const can = getPrivilegeList();

  const load = useCallback(async () => {
    const may = getPrivilegeList();
    setLoading(true);
    let bad = false;
    const read = async (allowed, url, params, pick = (r) => r.data) => {
      if (!allowed) return undefined;
      try {
        return pick(await axiosInstance.get(url, { params }));
      } catch (error) {
        bad = true;
        return undefined;
      }
    };
    const [portfolio, day, partners, due, overdue, worst, waiting] = await Promise.all([
      read(may.reportingTabView, URL.PORTFOLIO),
      read(may.reportingTabView, URL.DASHBOARD_ANALYTICS),
      read(may.reportingTabView, URL.DASHBOARD_PARTNERS),
      read(may.todayEmiTabView, URL.DASHBOARD_DUE),
      read(may.overDewTabView, URL.DASHBOARD_OVERDUE),
      read(may.overDewTabView, URL.OVERDUE, { size: 8 }, rowsOf),
      read(may.disbursementTabView, URL.DISBURSALS, { status: 4, size: MOST }, rowsOf),
    ]);
    setData({ portfolio, kpi: day?.kpi, partners: partners?.partners, due: due?.partners, overdue: overdue?.partners, worst, waiting });
    setFailed(bad);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const { portfolio, kpi, partners, due, overdue, worst, waiting } = data;
  const tiles = [
    can.reportingTabView && { label: "Principal outstanding", value: portfolio && inr(portfolio.totalPos), hint: portfolio && `${portfolio.totalLoans} running loans` },
    can.reportingTabView && { label: "Portfolio at risk, over 30 days", value: portfolio && `${Number(portfolio.par.par30).toFixed(2)}%`, hint: portfolio && `Over 90 days: ${Number(portfolio.par.par90).toFixed(2)}%` },
    can.reportingTabView && { label: "Disbursed today", value: kpi && inr(kpi.dailyAmountOut) },
    can.reportingTabView && { label: "Collected today", value: kpi && inr(kpi.dailyAmountIn) },
    can.todayEmiTabView && { label: "Due today, unpaid", value: due && inr(sum(due, "amount")), hint: due && `${sum(due, "emi_count")} EMIs`, onClick: () => navigate("/EmiSchedule") },
    can.overDewTabView && { label: "Overdue", value: overdue && inr(sum(overdue, "amount")), hint: overdue && `${sum(overdue, "emi_count")} EMIs on ${sum(overdue, "loan_count")} loans`, onClick: () => navigate("/OverdueList") },
    can.disbursementTabView && { label: "Waiting for payout", value: waiting && (waiting.length === MOST ? `${MOST}+` : waiting.length), hint: "Loans with all data received",
      onClick: () => navigate(can.disbursementUpload ? "/DisbursementUpload" : "/DisbursementList") },
  ].filter(Boolean);
  const empty = (rows, text, columns) => !rows?.length && (
    <tr><td colSpan={columns} className="text-center text-muted py-4">{loading ? "Loading…" : rows ? text : "This could not be read"}</td></tr>
  );

  return (
    <div className="dash">
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-4">
        <div>
          <div className="text-muted small">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })}</div>
          <h1 className="page-title mb-0">Dashboard</h1>
        </div>
        <Button color="light" size="sm" onClick={load} disabled={loading}><i className="bi bi-arrow-clockwise me-1"></i>{loading ? "Refreshing…" : "Refresh"}</Button>
      </div>
      {failed && !loading && <div className="alert alert-danger py-2" role="alert">Some figures could not be read. Press Refresh to try again.</div>}
      {!tiles.length && <div className="alert alert-info">You have no rights yet. Ask your administrator to give you some.</div>}

      <Row className="g-3 mb-4">
        {tiles.map((tile) => <Col xl={3} sm={6} key={tile.label}><Kpi {...tile} /></Col>)}
      </Row>

      <Row className="g-3">
        {can.overDewTabView && (
          <Col xl={7}><Card className="h-100"><CardBody>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="section-label mb-0">Longest overdue</h6>
              <Button size="sm" color="light" onClick={() => navigate("/OverdueList")}>All overdue <i className="bi bi-arrow-right"></i></Button>
            </div>
            <div className="table-responsive users-table dash-table"><table className="table align-middle mb-0">
              <thead><tr><th>Customer</th><th>Loan ID</th><th>Due since</th><th className="text-end">Overdue</th><th className="text-end">Days late</th></tr></thead>
              <tbody>
                {empty(worst, "No overdue EMIs", 5)}
                {worst?.map((e) => (
                  <tr key={e.loan_id}>
                    <td className="fw-semibold">{e.customer_name || "-"}</td>
                    <td>{can.loanDetailsView ? <a href={`#/LoanView?loanId=${e.loan_id}`}>{e.loan_id}</a> : e.loan_id}</td>
                    <td>{fmtDate(e.due_date)}</td><td className="text-end">{inr(e.overdue_amount)}</td>
                    <td className="text-end text-danger fw-semibold">{e.dpd ?? "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          </CardBody></Card></Col>
        )}
        {can.reportingTabView && (
          <Col xl={5}><Card className="h-100"><CardBody>
            <h6 className="section-label">LSPs today</h6>
            <div className="table-responsive"><table className="table align-middle mb-0">
              <thead><tr><th>LSP</th><th className="text-end">Collected</th><th className="text-end">Disbursed</th></tr></thead>
              <tbody>
                {empty(partners, "No money moved today", 3)}
                {partners?.map((p) => <tr key={p.partner}><td className="fw-semibold">{p.partner}</td><td className="text-end">{inr(p.payin)}</td><td className="text-end">{inr(p.payout)}</td></tr>)}
              </tbody>
            </table></div>
          </CardBody></Card></Col>
        )}
      </Row>
    </div>
  );
};

export default Dashboard;
