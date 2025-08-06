import React, { useEffect, useState } from 'react';

const DisbursementList = () => {
  const [disbursements, setDisbursements] = useState([]);

  useEffect(() => {
    // Replace with real API call later
    const dummyData = [
      {
        id: 1,
        customerName: 'Amit Verma',
        loanId: 'LN2025',
        disbursedDate: '2025-08-04',
        amount: 15000,
        status: 'Disbursed',
        mode: 'Bank Transfer',
      },
      {
        id: 2,
        customerName: 'Sneha Reddy',
        loanId: 'LN2026',
        disbursedDate: '2025-08-01',
        amount: 12000,
        status: 'Pending',
        mode: 'Cash',
      },
    ];
    setDisbursements(dummyData);
  }, []);

  return (
    <div className="container">
      <h3 className="mb-4">Disbursement List</h3>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Customer Name</th>
              <th>Loan ID</th>
              <th>Disbursed Date</th>
              <th>Amount</th>
              <th>Mode</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {disbursements.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.customerName}</td>
                <td>{item.loanId}</td>
                <td>{item.disbursedDate}</td>
                <td>₹{item.amount}</td>
                <td>{item.mode}</td>
                <td>
                  <span
                    className={`badge rounded-pill ${
                      item.status === 'Disbursed'
                        ? 'bg-success'
                        : item.status === 'Pending'
                        ? 'bg-warning text-dark'
                        : 'bg-secondary'
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-primary me-2" onClick={() => (window.location.href = `#/DisbursementView?loanId=${item.loanId}`) }>View</button>
                  <button className="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            ))}

            {disbursements.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  No disbursement records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DisbursementList;
