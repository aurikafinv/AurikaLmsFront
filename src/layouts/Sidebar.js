import { Button, Nav, NavItem } from "reactstrap";
import Logo from "./Logo";
import { Link, useLocation } from "react-router-dom";
import getPrivilegeList from "../peday/PrivilegeList";

const navigation = [
  {
    title: "Dashboard",
    href: "/Dashboard",
    icon: "bi bi-speedometer2",
    // no privilege key → always visible
  },
  {
    title: "Customer",
    href: "/CustomerList",
    icon: "bi bi-bell",
    privilegeKey: "customerTabView",
  },
  {
    title: "Loan",
    href: "/LoanList",
    icon: "bi bi-patch-check",
    privilegeKey: "loanTabView",
  },
  {
    title: "Collection",
    href: "/CollectionList",
    icon: "bi bi-hdd-stack",
    privilegeKey: "collectionTabView",
  },
  {
    title: "Disbursment",
    href: "/DisbursementList",
    icon: "bi bi-card-text",
    privilegeKey: "disbursementTabView",
  },
  {
    title: "All Employee",
    href: "/EmployeeList",
    icon: "bi bi-columns",
    privilegeKey: "employeeTabView",
  },
  {
    title: "Credit Under Writing",
    href: "/CreditUnderWriting",
    icon: "bi bi-layout-split",
    privilegeKey: "creditTabView",
  },
  {
    title: "OverDUe",
    href: "/OverDueList",
    icon: "bi bi-textarea-resize",
    privilegeKey: "overDewTabView",
  },
  {
    title: "Today Emi Schedule",
    href: "/TodayEmiSchedule",
    icon: "bi bi-textarea-resize",
    privilegeKey: "todayEmiTabView",
  },
  {
    title: "Product",
    href: "/ProductList",
    icon: "bi bi-link",
    privilegeKey: "productTabView",
  },
  {
    title: "Reject",
    href: "/RejectLoanList",
    icon: "bi bi-people",
    privilegeKey: "rejectTabView",
  },
];

const Sidebar = () => {
  const showMobilemenu = () => {
    document.getElementById("sidebarArea").classList.toggle("showSidebar");
  };

  let location = useLocation();
  const privilege = getPrivilegeList(); 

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
          {navigation.map((navi, index) => {
            // 👇 hide if privilegeKey exists and user doesn’t have it
            if (navi.privilegeKey && !privilege[navi.privilegeKey]) {
              return null;
            }
            return (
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
            );
          })}
        </Nav>
      </div>
    </div>
  );
};

export default Sidebar;
