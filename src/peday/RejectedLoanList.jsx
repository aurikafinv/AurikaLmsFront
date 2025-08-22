
import React, { useEffect, useState } from 'react';
import axiosInstance from '../request';
import { URL } from '../api'; 

const RejectLoanList = () => {
  const [rejectedLoans, setRejectedLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchRejectedLoans = async () => {
      try {
        const response = await axiosInstance.get(URL.LOAN_REJECT)
        // ✅ This should call your new backend endpoint
        const formattedData = response.data.map((loan) => ({
          id: loan.loan_id,
          customerId: loan.customer_id, 
          customerName: loan.borrower_name || 'N/A',
          loanType: loan.loan_type_name || 'N/A',
          amount: loan.loan_amount || 0,
          rejectionReason: loan.rejection_reason || 'N/A',
          appliedDate: loan.create_date || 'N/A',
          status: loan.status_name || 'N/A',
        }));
        setRejectedLoans(formattedData);
      } catch (error) {
        console.error('Error fetching rejected loans:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRejectedLoans();
  }, []);
  if (loading) {
    return <div className="container">Loading...</div>;
  }
  return (
    <div className="container">
      <h3 className="mb-4">Rejected Loan Applications</h3>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Customer Name</th>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Rejection Reason</th>
              <th>Applied Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rejectedLoans.length > 0 ? (
              rejectedLoans.map((loan, index) => (
                <tr key={loan.id}>
                  <td>{index + 1}</td>
                  <td>{loan.customerName}</td>
                  <td>{loan.loanType}</td>
                  <td>₹{loan.amount.toLocaleString()}</td>
                  <td>{loan.rejectionReason}</td>
                  <td>{loan.appliedDate}</td>
                  <td>
                    <span className="badge bg-danger">{loan.status}</span>
                  </td>
                  <td>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() =>
                      (window.location.href = `#/CustomerView?customer_id=${loan.customerId}`)
                    }
                  >
                    View
                  </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  No rejected loans found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RejectLoanList;
