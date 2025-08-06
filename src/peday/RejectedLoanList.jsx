import React, { useEffect, useState } from 'react';

const RejectLoanList = () => {
  const [rejectedLoans, setRejectedLoans] = useState([]);

  useEffect(() => {
    // Dummy rejected loan data; replace with real API call
    const dummyData = [
      {
        id: 1,
        customerName: 'Ravi Kumar',
        loanType: 'Personal Loan',
        amount: 200000,
        rejectionReason: 'Low CIBIL Score',
        appliedDate: '2025-07-18',
        status: 'Rejected',
      },
      {
        id: 2,
        customerName: 'Anita Sharma',
        loanType: 'Business Loan',
        amount: 750000,
        rejectionReason: 'Incomplete Documents',
        appliedDate: '2025-07-22',
        status: 'Rejected',
      },
    ];
    setRejectedLoans(dummyData);
  }, []);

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
            {rejectedLoans.map((loan, index) => (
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
                  <button className="btn btn-sm btn-info me-2">View</button>
                  <button className="btn btn-sm btn-warning">Re-Evaluate</button>
                </td>
              </tr>
            ))}
            {rejectedLoans.length === 0 && (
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
