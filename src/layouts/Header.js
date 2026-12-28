import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Collapse, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Nav, Navbar, NavbarBrand } from "reactstrap";
import brand from "../config/brand";
import getPrivilegeList from "../aurika/PrivilegeList";
import { clearSession } from "../session";
import BackButton from "./BackButton";
import GlobalSearch from "./GlobalSearch";

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const navigate = useNavigate();
  const atHome = useLocation().pathname.toLowerCase() === "/dashboard";
  const privilegeList = getPrivilegeList();
  const username = localStorage.getItem("username") || "User";

  const showMobilemenu = () => document.getElementById("sidebarArea").classList.toggle("showSidebar");
  const handleLogout = () => {
    clearSession();
    navigate("/Login");
  };

  return (
    <Navbar color="primary" dark expand="md">
      <div className="d-flex align-items-center gap-2">
        <Button color="primary" className="d-lg-none" onClick={showMobilemenu} aria-label="Menu">
          <i className="bi bi-list"></i>
        </Button>
        {!atHome && <BackButton home="/Dashboard" />}
        <NavbarBrand href="#/Dashboard" className="d-lg-none"><brand.Logo /></NavbarBrand>
      </div>

      <Button color="primary" size="sm" className="d-sm-block d-md-none" onClick={() => setIsOpen(!isOpen)} aria-label="More">
        <i className={`bi ${isOpen ? "bi-x" : "bi-three-dots-vertical"}`}></i>
      </Button>

      <Collapse navbar isOpen={isOpen}>
        <Nav className="me-auto" navbar></Nav>
        <GlobalSearch />
        <Dropdown isOpen={dropdownOpen} toggle={() => setDropdownOpen((open) => !open)}>
          <DropdownToggle color="primary"><i className="bi bi-person-circle fs-4" aria-label="My account"></i></DropdownToggle>
          <DropdownMenu end>
            <DropdownItem header>Hello, {username}</DropdownItem>
            <DropdownItem divider />
            {privilegeList.reportingTabView && (
              <DropdownItem onClick={() => navigate("/Reporting")}><i className="bi bi-file-earmark-bar-graph me-2"></i>Reports</DropdownItem>
            )}
            {privilegeList.privilegeTabView && (
              <DropdownItem onClick={() => navigate("/Privilege")}><i className="bi bi-shield-lock me-2"></i>Privileges</DropdownItem>
            )}
            {privilegeList.addEmployeeTabView && (
              <DropdownItem onClick={() => navigate("/EmployeeForm")}><i className="bi bi-person-plus me-2"></i>Add Employee</DropdownItem>
            )}
            <DropdownItem onClick={handleLogout}><i className="bi bi-box-arrow-right me-2"></i>Log out</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </Collapse>
    </Navbar>
  );
};

export default Header;
