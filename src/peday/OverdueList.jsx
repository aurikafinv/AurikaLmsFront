import React, { useEffect, useState } from 'react';

const OverdueList = () => {
  const [overdues, setOverdues] = useState([]);

  useEffect(() => {
    // Dummy data, replace this with actual API call
    const dummyData = [
      {
        id: 1,
        customerName: 'Aman Verma',
        loanId: 'LN001',
        dueAmount: 25000,
        dueDate: '2025-07-01',
        status: 'Overdue',
        remarks: 'Pending since last month',
      },
      {
        id: 2,
        customerName: 'Sneha Kapoor',
        loanId: 'LN002',
        dueAmount: 18000,
        dueDate: '2025-07-15',
        status: 'Overdue',
        remarks: 'Reminder sent',
      },
    ];
    setOverdues(dummyData);
  }, []);

  return (
    <div className="container">
      <h3 className="mb-4">Overdue List</h3>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Customer Name</th>
              <th>Loan ID</th>
              <th>Due Amount</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Remarks</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {overdues.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.customerName}</td>
                <td>{item.loanId}</td>
                <td>₹{item.dueAmount.toLocaleString()}</td>
                <td>{item.dueDate}</td>
                <td>
                  <span className="badge bg-danger">{item.status}</span>
                </td>
                <td>{item.remarks}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2">Edit</button>
                  <button className="btn btn-sm btn-info">Send Reminder</button>
                </td>
              </tr>
            ))}
            {overdues.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  No overdue records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OverdueList;
