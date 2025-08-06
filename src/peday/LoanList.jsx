import React, { useEffect, useState } from 'react';

const LoanList = () => {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    const dummyLoans = [
      {
        id: 101,
        loanNumber: 'LN123456',
        customerName: 'Rahul Sharma',
        loanAmount: 500000,
        tenure: '36 months',
        interestRate: '12%',
        status: 'Approved',
        startDate: '2023-01-15',
        endDate: '2026-01-15',
      },
      {
        id: 102,
        loanNumber: 'LN987654',
        customerName: 'Priya Mehta',
        loanAmount: 300000,
        tenure: '24 months',
        interestRate: '11%',
        status: 'Pending',
        startDate: '2024-03-10',
        endDate: '2026-03-10',
      },
    ];
    setLoans(dummyLoans);
  }, []);

  return (
  <div className="container ">
  <h3 className="mb-4">All Loan List</h3>

  <div className="table-responsive">
    <table
      className="table tablestyle table-sm table-bordered table-hover align-middle"// 👈 Prevent gaps
    >
      <thead className="table-dark">
        <tr>
          <th>#</th>
          <th>Loan No.</th>
          <th>Customer_Name</th>
          <th>Amount</th>
          <th>Tenure</th>
          <th>Interest</th>
          <th>Start_Date</th>
          <th>Close_Date</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {loans.map((loan, index) => (
          <tr key={loan.id}>
            <td>{index + 1}</td>
            <td>{loan.loanNumber}</td>
            <td>{loan.customerName}</td>
            <td>₹{loan.loanAmount.toLocaleString()}</td>
            <td>{loan.tenure}</td>
            <td>{loan.interestRate}</td>
            <td>{loan.startDate}</td>
            <td>{loan.endDate}</td>
            <td>
              <span
                className={`badge rounded-pill ${
                  loan.status === 'Approved'
                    ? 'bg-success'
                    : loan.status === 'Pending'
                      ? 'bg-warning text-dark'
                      : 'bg-secondary'
                }`}
              >
                {loan.status}
              </span>
            </td>
            <td>
              <button className="btn btn-sm btn-primary me-2" onClick={() => (window.location.href = `#/LoanView?loanId=${loan.id}`) }> View </button>
              <button className="btn btn-sm btn-danger">Delete</button>
            </td>
          </tr>
        ))}
        {loans.length === 0 && (
          <tr>
            <td colSpan="10" className="text-center text-muted">
              No loan records found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</div>
  );
};

export default LoanList;
