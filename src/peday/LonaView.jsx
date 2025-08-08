import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axiosInstance from "../request";
import { URL } from "../api";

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
    }
  }, [loanId]);

  const fetchLoanDetails = async (loanId) => {
    try {
      const res = await axiosInstance.get(`${URL.LOAN_LIST}?loanId=${loanId}`);
      if (Array.isArray(res.data) && res.data.length > 0) {
        const loanData = res.data[0];
        setLoan({
          partnerLoanId: loanData.loan_id,
          loanAmount: loanData.loan_amount,
          rateOfInterest: loanData.roi,
          tenure: loanData.tenure,
          status: loanData.status_name,
          loanDate: loanData.disbursed_date?.slice(0, 10),
          customerId: loanData.customer_id,
        });

        fetchEmiSchedule(loanData.customer_id);
      }
    } catch (error) {
      console.error("Failed to fetch loan details:", error);
    }
  };

  const fetchEmiSchedule = async (customerId) => {
    try {
      const res = await axiosInstance.get(
        `${URL.GET_ALL_EMI}?customerId=${customerId}`
      );
      if (Array.isArray(res.data)) {
        const emis = res.data.map((emi) => ({
          installmentNo: emi.emi_number,
          dueDate: (emi.emi_date.startsWith("0025") ? "2025" + emi.emi_date.slice(4) : emi.emi_date),
          emiAmount: emi.outstanding_amount,
          principalComponent: emi.outstanding_principal,
          interestComponent: emi.outstanding_interest,
          status: emi.emi_status,
        }));
        setEmiList(emis);
      }
    } catch (error) {
      console.error("Failed to fetch EMI schedule:", error);
      setEmiList([]);
    }
  };

  if (!loan) return <div className="text-center mt-5">Loading loan details...</div>;

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Loan Details</h3>

      {/* Loan Info Card */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-dark text-white">Loan Summary</div>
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
              {emiList.length > 0 ? (
                emiList.map((emi, index) => (
                  <tr key={index} className="text-center">
                    <td>{emi.installmentNo}</td>
                    <td>{emi.dueDate}</td>
                    <td>₹{emi.emiAmount.toLocaleString()}</td>
                    <td>₹{emi.principalComponent.toLocaleString()}</td>
                    <td>₹{emi.interestComponent.toLocaleString()}</td>
                    <td>
                      <span
                        className={`badge rounded-pill px-3 py-2 ${
                          emi.status === "Paid"
                            ? "bg-success"
                            : emi.status === "Overdue"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {emi.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">No EMI data available.</td>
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
