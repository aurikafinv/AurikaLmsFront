import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const LoanView = () => {
  const location = useLocation();

  const getLoanId = () => {
    const search = location.search || location.hash.split("?")[1] || "";
    const params = new URLSearchParams(search);
    return params.get("loanId");
  };

  const loanId = getLoanId();

  const [loan, setLoan] = useState(null);
  const [emiList, setEmiList] = useState([]);

  useEffect(() => {
    if (loanId) {
      fetchLoanDetails(loanId);
      fetchEmiSchedule(loanId);
    }
  }, [loanId]);

  const fetchLoanDetails = () => {
    const dummyLoan = {
      partnerLoanId: loanId,
      loanAmount: 500000,
      rateOfInterest: 12,
      tenure: 24,
      status: "Active",
      loanDate: "2025-08-01",
    };
    setLoan(dummyLoan);
  };

  const fetchEmiSchedule = () => {
    const dummyEmis = Array.from({ length: 12 }, (_, i) => ({
      installmentNo: i + 1,
      dueDate: `2025-${String((i % 12) + 1).padStart(2, "0")}-10`,
      emiAmount: 23500,
      principalComponent: 20000,
      interestComponent: 3500,
      status: i < 5 ? "Paid" : "Pending",
    }));
    setEmiList(dummyEmis);
  };

  if (!loan) return <div className="text-center mt-5">Loading loan details...</div>;

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Loan Details</h3>

      {/* Loan Info Card */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-dark text-white">
          Loan Summary
        </div>
        <div className="card-body row g-3">
          <div className="col-md-6">
            <label><strong>Loan ID</strong></label>
            <input className="form-control" disabled value={`#${loan.partnerLoanId}`} />
          </div>
          <div className="col-md-6">
            <label><strong>Loan Amount</strong></label>
            <input className="form-control" disabled value={`₹${loan.loanAmount.toLocaleString()}`} />
          </div>
          <div className="col-md-6">
            <label><strong>Interest Rate</strong></label>
            <input className="form-control" disabled value={`${loan.rateOfInterest}%`} />
          </div>
          <div className="col-md-6">
            <label><strong>Tenure</strong></label>
            <input className="form-control" disabled value={`${loan.tenure} months`} />
          </div>
          <div className="col-md-6">
            <label><strong>Status</strong></label>
            <input
              className={`form-control fw-bold text-white ${loan.status === "Active" ? "bg-success" : "bg-secondary"}`}
              disabled
              value={loan.status}
            />
          </div>
          <div className="col-md-6">
            <label><strong>Loan Date</strong></label>
            <input className="form-control" disabled value={loan.loanDate} />
          </div>
        </div>
      </div>

      {/* EMI Schedule */}
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <span>EMI Schedule</span>
          <span className="badge bg-info text-dark">Total EMIs: {emiList.length}</span>
        </div>
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle mb-0">
            <thead className="table-light">
              <tr className="text-center">
                <th>Installment</th>
                <th>Due Date</th>
                <th>EMI Amount</th>
                <th>Principal</th>
                <th>Interest</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {emiList.map((emi, index) => (
                <tr key={index} className="text-center">
                  <td>{emi.installmentNo}</td>
                  <td>{emi.dueDate}</td>
                  <td>₹{emi.emiAmount.toLocaleString()}</td>
                  <td>₹{emi.principalComponent.toLocaleString()}</td>
                  <td>₹{emi.interestComponent.toLocaleString()}</td>
                  <td>
                    <span
                      className={`badge rounded-pill px-3 py-2 
                        ${emi.status === "Paid" ? "bg-success" : "bg-warning text-dark"}`}
                    >
                      {emi.status}
                    </span>
                  </td>
                </tr>
              ))}
              {emiList.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center">
                    No EMI data available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LoanView;
