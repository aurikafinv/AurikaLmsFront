import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axiosInstance from "../request";
import { URL } from "../api";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import getPrivilegeList from "./PrivilegeList";


const LoanView = () => {
  const location = useLocation();

  const getLoanId = () => {
    const search = location.search || location.hash.split("?")[1] || "";
    const params = new URLSearchParams(search);
    return params.get("loanId");
  };

  const formatCurrency = (value) => {
    if (value == null) return "0";
    return value.toLocaleString();
  };


  const [editSection, setEditSection] = useState(null);
  const [editableData, setEditableData] = useState({
    loan_status: "",
    disbursal_status: "",
    comment: "",
  });

  const isEditing = (section) => editSection === section;


  const loanId = getLoanId();
  const [loan, setLoan] = useState(null);
  const [emiList, setEmiList] = useState([]);

  const privilegeList = getPrivilegeList();

  useEffect(() => {
    if (loanId) {
      fetchLoanDetails(loanId);
    }
  }, [loanId]);

  const handleSave = async () => {
    if (!editableData.comment?.trim()) {
      toast.error("Please write a comment before updating.", {
        position: "top-right",
      });
      return;
    }

    try {
      const userId = localStorage.getItem("userId");

      // Build payload dynamically
      const payload = {
        customer_id: loan.customerId,
        loan_id: loan.partnerLoanId,
        comment: editableData.comment,
        comment_by: Number(userId),
      };

      // ✅ Add only if user changed these
      if (editableData.loan_status) {
        payload.loan_status = Number(editableData.loan_status);
      }
      if (editableData.disbursal_status) {
        payload.disbursal_status = Number(editableData.disbursal_status);
      }

      const res = await axiosInstance.post(URL.ALL_STATUS_CHANGE, payload);

      // toast.success(res.data.message || "Status updated successfully", {
      //   position: "top-right",
      // });

      if (res.data.error) {
        toast.error(res.data.error, { position: "top-right" });
      }

      if (res.data.message) {
        toast.success(res.data.message, { position: "top-right" });
      }

      if (!res.data.error && !res.data.message) {
        toast.success("Status updated successfully", { position: "top-right" });
      }


      setEditSection(null);

      fetchLoanDetails(loan.partnerLoanId); // refresh
    } catch (error) {
      console.error("Failed to update loan status", error);
      toast.error(
        error.response?.data?.message || "Failed to update loan status",
        { position: "top-right" }
      );
    }
  };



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

        fetchEmiSchedule(loanData.customer_id, loanData.loan_id);
      }
    } catch (error) {
      console.error("Failed to fetch loan details:", error);
    }
  };

  const fetchEmiSchedule = async (customerId, loanId) => {
    try {
      const res = await axiosInstance.get(
        `${URL.GET_ALL_EMI}?customerId=${customerId}&loanId=${loanId}`
      );
      if (Array.isArray(res.data)) {
        const emis = res.data.map((emi) => ({
          installmentNo: emi.emi_number,
          dueDate: (emi.emi_date.startsWith("0025") ? "2025" + emi.emi_date.slice(4) : emi.emi_date),
          emiAmount: emi.outstanding_amount,
          principalComponent: emi.outstanding_principal,
          interestComponent: emi.outstanding_interest,
          status: emi.emi_status,
          fullIntrest: emi.full_tenure_intrest,
          fullEmiAmount: emi.full_emi_amount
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
            <input className="form-control" disabled value={`${loan.tenure} days`} />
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

      {/* Status Management */}
      {privilegeList.statusEdit && (
        <div className="card mt-3 shadow-sm">
          <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
            <span>Status Management</span>
            {!isEditing("Status") ? (
              privilegeList.statusEdit && (
                <button
                  className="btn btn-sm btn-warning"
                  onClick={() => {
                    setEditableData({
                      loan_status: "",
                      disbursal_status: "",
                      comment: "",
                    });
                    setEditSection("Status");
                  }}
                >
                  Edit
                </button>
              )
            ) : (
              <div>
                <button className="btn btn-sm btn-success me-2" onClick={handleSave}>
                  Save
                </button>
                <button
                  className="btn btn-sm btn-secondary"
                  onClick={() => setEditSection(null)}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="card-body row">
            <div className="col-md-6 mb-2">
              <label>Loan Status</label>
              <select
                className="form-control"
                value={
                  isEditing("Status")
                    ? editableData.loan_status || ""
                    : loan.status || "-NA-"
                }
                onChange={(e) =>
                  setEditableData((prev) => ({
                    ...prev,
                    loan_status: e.target.value,
                  }))
                }
                disabled={!isEditing("Status")}
              >
                <option value="">Select</option>
                <option value="1">Active</option>
                <option value="2">Pending</option>
                <option value="3">Closed</option>
                <option value="4">Reject</option>
              </select>
            </div>

            {/* <div className="col-md-6 mb-2">
              <label>Disbursal Status</label>
              <select
                className="form-control"
                value={
                  isEditing("Status")
                    ? editableData.disbursal_status || ""
                    : loan.disbursal_status || "-NA-"
                }
                onChange={(e) =>
                  setEditableData((prev) => ({
                    ...prev,
                    disbursal_status: e.target.value,
                  }))
                }
                disabled={!isEditing("Status")}
              >
                <option value="">Select</option>
                <option value="1">Loan Approved</option>
                <option value="2">Loan Processing</option>
                <option value="3">Loan Processed</option>
              </select>
            </div> */}

            <div className="col-md-12 mb-2">
              <label>Comment</label>
              <textarea
                className="form-control"
                value={isEditing("Status") ? editableData.comment || "" : "-"}
                onChange={(e) =>
                  setEditableData((prev) => ({
                    ...prev,
                    comment: e.target.value,
                  }))
                }
                disabled={!isEditing("Status")}
              />
            </div>
          </div>
        </div>
      )}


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
                <th>Full Emi Amount</th>
                <th>Full Tenure Intrest</th>
              </tr>
            </thead>
            <tbody>
              {emiList.length > 0 ? (
                emiList.map((emi, index) => (
                  <tr key={index} className="text-center">
                    <td>{emi.installmentNo}</td>
                    <td>{emi.dueDate}</td>
                    {/* <td>₹{emi.emiAmount.toLocaleString()}</td>
                    <td>₹{emi.principalComponent.toLocaleString()}</td>
                    <td>₹{emi.interestComponent.toLocaleString()}</td> */}
                    <td>₹{formatCurrency(emi.emiAmount)}</td>
                    <td>₹{formatCurrency(emi.principalComponent)}</td>
                    <td>₹{formatCurrency(emi.interestComponent)}</td>
                    <td>
                      <span
                        className={`badge rounded-pill px-3 py-2 ${emi.status === "Paid"
                            ? "bg-success"
                            : emi.status === "Overdue"
                              ? "bg-danger"
                              : "bg-warning text-dark"
                          }`}
                      >
                        {emi.status}
                      </span>
                    </td>
                    <td>₹{formatCurrency(emi.fullEmiAmount)}</td>
                    <td>₹{formatCurrency(emi.fullIntrest)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">No EMI data available.</td>
                </tr>
              )}
            </tbody>
          </table>
          <ToastContainer />
        </div>
      </div>
    </div>
  );
};

export default LoanView;
