import React, { useEffect, useState } from 'react';

const CollectionList = () => {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    // Replace with actual API call
    const dummyCollections = [
      {
        id: 1,
        customerName: 'Rahul Sharma',
        loanId: 'LN1001',
        collectionDate: '2025-08-05',
        amountCollected: 4500,
        mode: 'UPI',
        status: 'Successful',
      },
      {
        id: 2,
        customerName: 'Priya Mehta',
        loanId: 'LN1002',
        collectionDate: '2025-08-03',
        amountCollected: 3000,
        mode: 'Cash',
        status: 'Pending',
      },
    ];
    setCollections(dummyCollections);
  }, []);

  return (
    <div className="container">
      <h3 className="mb-4">Collection List</h3>
      <div className="table-responsive">
        <table className="table  table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Customer Name</th>
              <th>Loan ID</th>
              <th>Collection Date</th>
              <th>Amount Collected</th>
              <th>Mode</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {collections.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.customerName}</td>
                <td>{item.loanId}</td>
                <td>{item.collectionDate}</td>
                <td>₹{item.amountCollected}</td>
                <td>{item.mode}</td>
                <td>
                  <span
                    className={`badge rounded-pill ${
                      item.status === 'Successful'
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
                  <button className="btn btn-sm btn-primary me-2" onClick={() => (window.location.href = `#/LoanView?loanId=${item.loanId}`) }> View</button>
                  <button className="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            ))}

            {collections.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  No collection records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CollectionList;
