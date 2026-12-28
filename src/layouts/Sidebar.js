import { useEffect, useState } from "react";
import { Button, Collapse } from "reactstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import getPrivilegeList from "../aurika/PrivilegeList";
import { clearSession } from "../session";

// In the order of the work: a customer is checked, gets the loan, pays it back.
// Items are hidden without their privilege; an empty group is hidden.
const navigation = [
  { title: "Dashboard", href: "/Dashboard", icon: "bi bi-speedometer2" },
  { title: "Customers", href: "/CustomerList", icon: "bi bi-people", privilegeKey: "customerTabView" },
  {
    group: "Credit",
    icon: "bi bi-journal-check",
    items: [
      { title: "Credit Underwriting", href: "/CreditUnderwriting", icon: "bi bi-person-check", privilegeKey: "creditTabView" },
      { title: "BRE Rules", href: "/BreRulesList", icon: "bi bi-clipboard-check", privilegeKey: "creditTabView" },
      { title: "Soft Approvals", href: "/SoftApprovalList", icon: "bi bi-check2-square", privilegeKey: "creditTabView" },
      { title: "BRE Scheduler", href: "/BreButton", icon: "bi bi-cpu", privilegeKey: "breButtonView" },
      { title: "Rejected", href: "/RejectLoanList", icon: "bi bi-x-circle", privilegeKey: "rejectTabView" },
      { title: "Blocked Areas", href: "/Blocked", icon: "bi bi-geo-alt", privilegeKey: "blockTabView" },
    ],
  },
  {
    group: "Loans",
    icon: "bi bi-cash-coin",
    items: [
      { title: "All Loans", href: "/LoanList", icon: "bi bi-cash", privilegeKey: "loanTabView" },
      { title: "Disbursement", href: "/DisbursementList", icon: "bi bi-bank", privilegeKey: "disbursementTabView" },
      { title: "Payout Request", href: "/PayoutRequest", icon: "bi bi-wallet", privilegeKey: "payoutRequestTabView" },
      { title: "Loan Products", href: "/ProductList", icon: "bi bi-box", privilegeKey: "productTabView" },
    ],
  },
  {
    group: "EMI & Collection",
    icon: "bi bi-wallet2",
    items: [
      { title: "Today EMI Schedule", href: "/TodayEmiSchedule", icon: "bi bi-calendar-check", privilegeKey: "todayEmiTabView" },
      { title: "Overdue", href: "/OverdueList", icon: "bi bi-exclamation-circle", privilegeKey: "overDewTabView" },
      { title: "Collection", href: "/CollectionList", icon: "bi bi-collection", privilegeKey: "collectionTabView" },
      { title: "Payment", href: "/Payment", icon: "bi bi-credit-card", privilegeKey: "paymentTabView" },
    ],
  },
  { title: "Reports", href: "/Reporting", icon: "bi bi-file-earmark-bar-graph", privilegeKey: "reportingTabView" },
  {
    group: "Settings",
    icon: "bi bi-gear",
    items: [
      { title: "Employees", href: "/EmployeeList", icon: "bi bi-person-badge", privilegeKey: "employeeTabView" },
      { title: "Add Employee", href: "/EmployeeForm", icon: "bi bi-person-plus", privilegeKey: "addEmployeeTabView" },
      { title: "Privileges", href: "/Privilege", icon: "bi bi-shield-lock", privilegeKey: "privilegeTabView" },
    ],
  },
];

// A detail page keeps its list's menu item marked.
const PARENT = {
  "/customerview": "/customerlist",
  "/loanview": "/loanlist",
  "/disbursementview": "/disbursementlist",
  "/ruleengine": "/creditunderwriting",
  "/rejectsummary": "/rejectloanlist",
  "/addproduct": "/productlist",
  "/employeeview": "/employeelist",
};

const NavLinkItem = ({ navi, active, sub }) => (
  <Link to={navi.href} className={`sb-link ${sub ? "sb-sub" : ""} ${active ? "active" : ""}`} title={navi.title}>
    <i className={navi.icon}></i>
    <span className="sb-text">{navi.title}</span>
  </Link>
);

const Sidebar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const privilege = getPrivilegeList();
  const allowed = (n) => !n.privilegeKey || privilege[n.privilegeKey];
  const path = pathname.toLowerCase();
  const here = PARENT[path] || path;
  const isActive = (href) => here === href.toLowerCase();

  // Accordion: one group open at a time - the one of the open page, or the one clicked.
  const activeGroup = navigation.find((n) => n.group && n.items.some((i) => isActive(i.href)))?.group;
  const [open, setOpen] = useState(activeGroup);
  useEffect(() => {
    if (activeGroup) setOpen(activeGroup);
    document.getElementById("sidebarArea")?.classList.remove("showSidebar"); // the mobile menu closes after navigating
  }, [activeGroup, here]);

  const name = localStorage.getItem("username") || "User";
  const logout = () => {
    clearSession();
    navigate("/Login");
  };

  return (
    <div className="sb">
      <div className="sb-head">
        <Logo />
        <Button close size="sm" className="ms-auto d-lg-none" onClick={() => document.getElementById("sidebarArea").classList.toggle("showSidebar")}></Button>
      </div>

      <nav className="sb-nav">
        {navigation.map((navi) => {
          if (!navi.group) {
            return allowed(navi) ? <NavLinkItem key={navi.href} navi={navi} active={isActive(navi.href)} /> : null;
          }
          const items = navi.items.filter(allowed);
          if (!items.length) return null;
          const expanded = open === navi.group;
          const hasActive = items.some((i) => isActive(i.href));
          return (
            <div key={navi.group} className={`sb-group ${expanded ? "open" : ""}`}>
              <button type="button" className={`sb-group-btn ${hasActive ? "has-active" : ""}`}
                      onClick={() => setOpen(expanded ? null : navi.group)} aria-expanded={expanded}>
                <i className={navi.icon}></i>
                <span className="sb-text">{navi.group}</span>
                <i className="bi bi-chevron-down sb-chevron"></i>
              </button>
              <Collapse isOpen={expanded}>
                <div className="sb-items">
                  {items.map((i) => <NavLinkItem key={i.href} navi={i} active={isActive(i.href)} sub />)}
                </div>
              </Collapse>
            </div>
          );
        })}
      </nav>

      <div className="sb-foot">
        <span className="sb-avatar">{name.split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((x) => x[0].toUpperCase()).join("")}</span>
        <span className="sb-user">
          <span className="sb-user-name">{name}</span>
          <span className="sb-user-role">LMS user</span>
        </span>
        <button type="button" className="sb-logout" title="Log out" aria-label="Log out" onClick={logout}><i className="bi bi-box-arrow-right"></i></button>
      </div>
    </div>
  );
};

export default Sidebar;
