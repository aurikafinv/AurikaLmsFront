// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const CreditUnderwriting = () => {
//   const navigate = useNavigate();
//   const [customerId, setCustomerId] = useState("");
//   const [loanId, setLoanId] = useState("");

//   const handleViewRuleEngine = () => {
//     if (!customerId || !loanId) {
//       alert("Please enter both Customer ID and Loan ID");
//       return;
//     }
//     navigate(`/RuleEngine?customerId=${customerId}&loanId=${loanId}`);

//   };

//   return (
//     <div className="container mt-4">
//       <h4 className="mb-3">Credit Underwriting</h4>

//       <div className="row mb-3">
//         <div className="col-md-4">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Enter Customer ID"
//             value={customerId}
//             onChange={(e) => setCustomerId(e.target.value)}
//           />
//         </div>
//         <div className="col-md-4">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Enter Loan ID"
//             value={loanId}
//             onChange={(e) => setLoanId(e.target.value)}
//           />
//         </div>
//         <div className="col-md-4">
//           <button
//             type="button"
//             className="btn btn-outline-primary px-4"
//             onClick={handleViewRuleEngine}
//           >
//             View Rule Engine
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreditUnderwriting;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreditUnderwriting = () => {
  const navigate = useNavigate();
  const [customerId, setCustomerId] = useState("");
  const [loanId, setLoanId] = useState("");
  const [showInputs, setShowInputs] = useState(false);

  const handleViewClick = () => {
    // First click shows inputs
    if (!showInputs) {
      setShowInputs(true);
      return;
    }

    // When inputs are visible, validate and navigate
    if (!customerId || !loanId) {
      alert("Please enter both Customer ID and Loan ID");
      return;
    }

    navigate(`/RuleEngine?customerId=${customerId}&loanId=${loanId}`);
  };

  return (
    <div className="container mt-4">
      <h4 className="mb-3">Credit Underwriting</h4>

      <div className="row">
        {/* Rule Engine Box */}
        <div className="col-md-3">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h6 className="text-uppercase text-muted mb-2">Rule Engine</h6>

              {!showInputs ? (
                <span
                  className="text-primary"
                  style={{ cursor: "pointer" }}
                  onClick={handleViewClick}
                >
                  View
                </span>
              ) : (
                <div>
                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Enter Customer ID"
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                  />
                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Enter Loan ID"
                    value={loanId}
                    onChange={(e) => setLoanId(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    onClick={handleViewClick}
                  >
                    Go to Rule Engine
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* You can add more boxes here just like Bureau Reports, etc. */}
      </div>
    </div>
  );
};

export default CreditUnderwriting;
