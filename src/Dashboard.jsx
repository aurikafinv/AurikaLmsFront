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
      <div className="kpi-value">{typeof value === "number" ? value.toLocaleString("en-IN") : value ?? "—"}</div>
      {hint ? <div className="kpi-hint">{hint}</div> : null}
    </div>
  );
  return onClick ? <button type="button" className="kpi clickable w-100" onClick={onClick}>{body}</button> : <div className="kpi">{body}</div>;
};

const Dashboard = () => {
  const navigate = useNavigate();
  // undefined = not read (or it failed): shown as "—", never as 0.
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    const can = getPrivilegeList();
    setLoading(true);
    const read = async (allowed, url, pick) => {
      if (!allowed) return undefined;
      try {
        return pick(await axiosInstance.get(url));
      } catch (error) {
        console.error("Dashboard:", url, error);
        return undefined;
      }
    };
    const [counts, overdue, today, payouts] = await Promise.all([
      read(true, URL.COUNTS, (r) => r.data),
      read(can.overDewTabView, URL.OVERDUE_LIST, rowsOf),
      read(can.todayEmiTabView, URL.GET_TODAY_EMI, rowsOf),
      read(can.payoutRequestTabView, URL.SUCCESS_FUND, rowsOf),
    ]);
    setData({ counts, overdue, today, payouts });
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const can = getPrivilegeList();
  const { counts, overdue, today, payouts } = data;
  const to = (allowed, url) => (allowed ? () => navigate(url) : undefined);
  const overdueLoans = overdue && new Set(overdue.map((e) => e.loan_id)).size;
  const overdueAmount = overdue && overdue.reduce((sum, e) => sum + Number(e.outstanding_amount || 0), 0);
  const worst = overdue && [...overdue].sort((a, b) => Number(b.dpd || 0) - Number(a.dpd || 0)).slice(0, 8);

  const tiles = [
    { label: "Active customers", value: counts?.["Active Customer"], onClick: to(can.customerTabView, "/CustomerList?status=Approved") },
    { label: "New customers today", value: counts?.["Today Customer"], onClick: to(can.customerTabView, "/CustomerList") },
    { label: "Rejected customers", value: counts?.["Reject Cusomter"], onClick: to(can.rejectTabView, "/RejectLoanList") }, // spelled so by the backend
    { label: "Loans disbursed", value: counts?.["Disbursed Loan"], hint: "Paid out to customers", onClick: to(can.disbursementTabView, "/DisbursementList") },
    ...(can.overDewTabView ? [
      { label: "Overdue loans", value: overdueLoans, hint: overdue ? `${overdue.length} EMIs late` : "", onClick: () => navigate("/OverdueList") },
      { label: "Overdue amount", value: overdue && inr(overdueAmount), hint: "Left to pay on late EMIs", onClick: () => navigate("/OverdueList") },
    ] : []),
  ];

  const attention = [
    payouts?.length > 0 && { icon: "bi-wallet", tone: "warning", text: `${payouts.length} payout request${payouts.length === 1 ? "" : "s"} waiting for a decision`, url: "/PayoutRequest" },
    today?.length > 0 && { icon: "bi-calendar-check", tone: "info", text: `${today.length} EMI${today.length === 1 ? "" : "s"} in today's schedule`, url: "/TodayEmiSchedule" },
    overdueLoans > 0 && { icon: "bi-alarm", tone: "danger", text: `${overdueLoans} loan${overdueLoans === 1 ? "" : "s"} overdue`, url: "/OverdueList" },
  ].filter(Boolean);
  const unread = !loading && ((can.payoutRequestTabView && !payouts) || (can.todayEmiTabView && !today) || (can.overDewTabView && !overdue));

  const actions = [
    [can.creditTabView, "bi-person-check", "Run a credit check", "/CreditUnderwriting"],
    [can.paymentTabView, "bi-credit-card", "Record a payment", "/Payment"],
    [can.loanTabView, "bi-cash", "All loans", "/LoanList"],
    [can.reportingTabView, "bi-bar-chart-line", "Reports", "/Reporting"],
  ].filter(([allowed]) => allowed);

  return (
    <div className="dash">
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-4">
        <div>
          <div className="text-muted small">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
          <h1 className="page-title mb-0">Dashboard</h1>
        </div>
        <Button color="light" size="sm" onClick={load} disabled={loading}><i className="bi bi-arrow-clockwise me-1"></i>{loading ? "Refreshing…" : "Refresh"}</Button>
      </div>

      <Row className="g-3 mb-4">
        {tiles.map((tile) => <Col xl={4} sm={6} key={tile.label}><Kpi {...tile} /></Col>)}
      </Row>

      <Row className="g-3">
        {can.overDewTabView && (
          <Col xl={8}>
            <Card className="mb-3"><CardBody>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="section-label mb-0">Longest overdue</h6>
                <Button size="sm" color="light" onClick={() => navigate("/OverdueList")}>All overdue <i className="bi bi-arrow-right"></i></Button>
              </div>
              <div className="table-responsive users-table dash-table">
                <table className="table align-middle mb-0">
                  <thead><tr><th>Customer</th><th>Loan ID</th><th>Due date</th><th className="text-end">Left to pay</th><th className="text-end">Days late</th></tr></thead>
                  <tbody>
                    {!worst?.length && <tr><td colSpan={5} className="text-center text-muted py-4">{loading ? "Loading…" : overdue ? "No overdue EMIs" : "The overdue list could not be read"}</td></tr>}
                    {worst?.map((e, i) => (
                      <tr key={e.id ?? i}>
                        <td className="fw-semibold">{e.customer_name || "-"}</td>
                        <td>{can.loanDetailsView ? <a href={`#/LoanView?loanId=${e.loan_id}`}>{e.loan_id}</a> : e.loan_id}</td>
                        <td>{fmtDate(e.emi_date)}</td>
                        <td className="text-end">{inr(e.outstanding_amount)}</td>
                        <td className="text-end text-danger fw-semibold">{e.dpd ?? "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardBody></Card>
          </Col>
        )}

        <Col xl={can.overDewTabView ? 4 : 12}>
          <Card className="mb-3"><CardBody>
            <h6 className="section-label">Needs attention</h6>
            {attention.map((a) => (
              <button key={a.url} type="button" className="attention" onClick={() => navigate(a.url)}>
                <span className={`kpi-icon sm tone-${a.tone}`}><i className={`bi ${a.icon}`}></i></span>
                <span className="flex-grow-1 text-start">{a.text}</span>
                <i className="bi bi-chevron-right text-muted"></i>
              </button>
            ))}
            {loading && !attention.length && <div className="text-muted py-2">Loading…</div>}
            {unread && <div className="text-danger small py-2">Some figures could not be read. Press Refresh to try again.</div>}
            {!loading && !unread && !attention.length && (
              <div className="d-flex align-items-center gap-2 text-success py-2"><i className="bi bi-check-circle-fill"></i> All clear</div>
            )}
          </CardBody></Card>
          {actions.length > 0 && (
            <Card className="mb-3"><CardBody>
              <h6 className="section-label">Quick actions</h6>
              <div className="d-grid gap-2">
                {actions.map(([, icon, text, url]) => (
                  <Button key={url} color="light" size="sm" className="text-start py-2" onClick={() => navigate(url)}><i className={`bi ${icon} me-2`}></i>{text}</Button>
                ))}
              </div>
            </CardBody></Card>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
