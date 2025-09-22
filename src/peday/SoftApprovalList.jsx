import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../request";
import { URL } from "../api";

const SoftApprovalList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const [approvals, setApprovals] = useState([]);

  const customerId = queryParams.get("customerId") || "";
  const loanId = queryParams.get("loanId") || "";

  const fetchSoftApprovals = () => {
    const query = [];
    if (customerId) query.push(`customerId=${customerId}`);
    if (loanId) query.push(`loanId=${loanId}`);
    const queryString = query.length ? `?${query.join("&")}` : "";

    axiosInstance
      .get(`${URL.SoftApprovalList}${queryString}`)
      .then((res) => setApprovals(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchSoftApprovals();
  }, []);

  const handleBack = () => {
    navigate(-1); // Go back
  };

  const handleUpdate = (custId, lnId, isApproved) => {
    axiosInstance
      .post(`${URL.SoftApprovalList}/update`, null, {
        params: { customerId: custId, loanId: lnId, isApproved },
      })
      .then((res) => {
        alert(res.data.message);
        // Optimistically update the state so UI updates immediately
        setApprovals((prev) =>
          prev.map((item) =>
            item.customerId === custId && item.loanId === lnId
              ? { ...item, isApproved }
              : item
          )
        );
      })
      .catch((err) => {
        console.error(err);
        alert("Error updating soft approval");
      });
  };

  return (
    <div className="container mt-4">
      <div className="mb-3">
        <button className="btn btn-secondary" onClick={handleBack}>
          &larr; Back
        </button>
      </div>

      <h4>Soft Approval List</h4>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer Name</th>
            <th>Loan ID</th>
            <th>Soft Approval Amount</th>
            <th>ROI</th>
            <th>Tenure</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {approvals.length ? (
            approvals.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.customerName || "-"}</td>
                <td>{item.loanId}</td>
                <td>{item.softApprovalAmount}</td>
                <td>{item.roi}</td>
                <td>{item.tenure}</td>
                <td>
                  {item.isApproved === 1
                    ? "Approved"
                    : item.isApproved === 0
                    ? "Rejected"
                    : "Pending"}
                </td>
                <td>
                  {item.isApproved === null || item.isApproved === undefined ? (
                    <>
                      <button
                        className="btn btn-success btn-sm me-1"
                        onClick={() =>
                          handleUpdate(item.customerId, item.loanId, 1)
                        }
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          handleUpdate(item.customerId, item.loanId, 0)
                        }
                      >
                        Reject
                      </button>
                    </>
                  ) : item.isApproved === 1 ? (
                    "Approved"
                  ) : item.isApproved === 0 ? (
                    "Rejected"
                  ) : (
                    "Pending"
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SoftApprovalList;
