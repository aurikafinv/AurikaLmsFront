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


import React from "react";
import { Navigate } from "react-router-dom";
import getPrivilegeList from "../peday/PrivilegeList";

const ProtectedRoute = ({ element, privilegeKey }) => {
  const privilege = getPrivilegeList();

  if (privilegeKey && !privilege[privilegeKey]) {
    return <Navigate to="/Dashboard" replace />;
  }

  return element;
};

export default ProtectedRoute;
