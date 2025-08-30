// import React from "react";
// import { Navigate } from "react-router-dom";
// import getPrivilegeList from "../peday/PrivilegeList";

// const ProtectedRoute = ({ element, privilegeKey }) => {
//   const privilege = getPrivilegeList();

//   if (privilegeKey && !privilege[privilegeKey]) {

//     return <Navigate to="/Dashboard" replace />;
//   }

//   return element;
// };

// export default ProtectedRoute;



// import React from "react";
// import { Navigate } from "react-router-dom";
// import getPrivilegeList from "./peday/PrivilegeList";

// const ProtectedRoute = ({ element, privilegeKey }) => {
//   const privilege = getPrivilegeList();

//   if (privilegeKey && !privilege[privilegeKey]) {
//     return <Navigate to="/Dashboard" replace />;
//   }

//   return element;
// };

// export default ProtectedRoute;


// import React from "react";
// import { Navigate } from "react-router-dom";
// import getPrivilegeList from "./peday/PrivilegeList";

// const ProtectedRoute = ({ element, privilegeKey }) => {
//   const privilege = getPrivilegeList() || {};
//   const token = localStorage.getItem("authToken");

//   // 1. Not logged in → redirect to login
//   if (!token) return <Navigate to="/Login" replace />;

//   // 2. Privilege check
//   if (privilegeKey && !privilege[privilegeKey]) {
//     return <Navigate to="/Dashboard" replace />;
//   }

//   return element;
// };

// export default ProtectedRoute;


import React from "react";
import { Navigate } from "react-router-dom";
import getPrivilegeList from "./peday/PrivilegeList";

const ProtectedRoute = ({ element, privilegeKey }) => {
  const token = localStorage.getItem("authToken"); // check login
  const privilege = getPrivilegeList();

  if (!token) return <Navigate to="/Login" replace />; // not logged in
  if (privilegeKey && !privilege[privilegeKey]) return <Navigate to="/" replace />; // no privilege

  return element;
};

export default ProtectedRoute;
