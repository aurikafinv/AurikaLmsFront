import { Button, Nav, NavItem } from "reactstrap";
import Logo from "./Logo";
import { Link, useLocation } from "react-router-dom";

const navigation = [
  {
    title: "Dashboard",
    href: "/Dashboard",
    icon: "bi bi-speedometer2",
  },
  {
    title: "Customer",
    href: "/CustomerList",
    icon: "bi bi-bell",
  },
  {
    title: "Loan",
    href: "/LoanList",
    icon: "bi bi-patch-check",
  },
  {
    title: "Collection",
    href: "/CollectionList",
    icon: "bi bi-hdd-stack",
  },
  {
    title: "Disbursment",
    href: "/DisbursementList",
    icon: "bi bi-card-text",
  },
  {
    title: "All Employee",
    href: "/EmployeeList",
    icon: "bi bi-columns",
  },
  {
    title: "Credit Under Writing",
    href: "/CreditUnderWriting",
    icon: "bi bi-layout-split",
  },
  {
    title: "OverDUe",
    href: "/OverDueList",
    icon: "bi bi-textarea-resize",
  },
   {
    title: "Today Emi Schedule",
    href: "/TodayEmiSchedule",
    icon: "bi bi-textarea-resize",
  },
  {
    title: "Product",
    href: "/ProductList",
    icon: "bi bi-link",
  },
  {
    title: "Reject",
    href: "/RejectLoanList",
    icon: "bi bi-people",
  },
];

const Sidebar = () => {
  const showMobilemenu = () => {
    document.getElementById("sidebarArea").classList.toggle("showSidebar");
  };
  let location = useLocation();

  return (
    <div className="p-3 sidebarfixed">
      <div className="d-flex align-items-center">
        <Logo />
        <span className="ms-auto d-lg-none">
        <Button
          close
          size="sm"
          className="ms-auto d-lg-none"
          onClick={() => showMobilemenu()}
        ></Button>
        </span>
      </div>
      <div className="pt-4 mt-2">
        <Nav vertical className="sidebarNav">
          {navigation.map((navi, index) => (
            <NavItem key={index} className="sidenav-bg">
              <Link
                to={navi.href}
                className={
                  location.pathname === navi.href
                    ? "text-primary nav-link py-3"
                    : "nav-link text-secondary py-3"
                }
              >
                <i className={navi.icon}></i>
                <span className="ms-3 d-inline-block">{navi.title}</span>
              </Link>
            </NavItem>
          ))}
          
        </Nav>
      </div>
    </div>
  );
};

export default Sidebar;
