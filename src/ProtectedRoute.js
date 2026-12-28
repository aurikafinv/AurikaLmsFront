import React from "react";
import { Navigate } from "react-router-dom";
import getPrivilegeList from "./aurika/PrivilegeList";
import { isLoggedIn } from "./session";

const ProtectedRoute = ({ element, privilegeKey }) => {
  if (!isLoggedIn()) return <Navigate to="/Login" replace />;
  if (privilegeKey && !getPrivilegeList()[privilegeKey]) return <Navigate to="/Dashboard" replace />;
  return element;
};

export default ProtectedRoute;
