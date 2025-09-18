import React, { useEffect, useState } from 'react';
import { URL } from '../api';
import axiosInstance from '../request';
import getPrivilegeList from "./PrivilegeList";

const LoanList = () => {
  const [loans, setLoans] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [disbursedDate, setDisbursedDate] = useState('');
  const [status, setStatus] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(10);

  const privilegeList = getPrivilegeList();

  const fetchLoans = async () => {
    try {
      const params = new URLSearchParams();
      if (filterType === 'customerId') params.append('customerId', filterValue);
      if (filterType === 'loanId') params.append('loanId', filterValue);
      if (disbursedDate) params.append('disbursedDate', disbursedDate);
      if (status) params.append('status', status);

      const res = await axiosInstance.get(`${URL.LOAN_LIST}?${params.toString()}`);

      if (Array.isArray(res.data)) {
        const uniqueLoansMap = new Map();
        res.data.forEach(item => {
          if (!uniqueLoansMap.has(item.loan_id)) {
            uniqueLoansMap.set(item.loan_id, item);
          }
        });
        setLoans(Array.from(uniqueLoansMap.values()));
      } else {
        setLoans([]);
      }
      setCurrentPage(1); // reset to first page on new search
    } catch (error) {
      console.error('Error fetching loans:', error);
      setLoans([]);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      fetchLoans();
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(loans.length / rowsPerPage);
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = loans.slice(indexOfFirstRow, indexOfLastRow);

  return (
    <div className="container">
      <h3 className="mb-4">All Loan List</h3>

      {/* Filter Section */}
      <div className="card mb-4 p-3">
        <div className="row gx-2 gy-2 align-items-end">
          <div className="col-auto">
            <label className="form-label">Filter Type</label>
            <select
              className="form-select form-select-sm"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              onKeyDown={(e) => e.preventDefault()}
            >
              <option value="">Select</option>
              <option value="customerId">Customer ID</option>
              <option value="loanId">Loan ID</option>
            </select>
          </div>

          {filterType && (
            <div className="col-auto">
              <label className="form-label">
                {filterType === 'customerId' ? 'Customer ID' : 'Loan ID'}
              </label>
              <input
                type="number"
                className="form-control form-control-sm"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
          )}

          <div className="col-auto">
            <label className="form-label">Disbursed Date</label>
            <input
              type="date"
              className="form-control form-control-sm"
              value={disbursedDate}
              onChange={(e) => setDisbursedDate(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          <div className="col-auto">
            <label className="form-label">Status</label>
            <select
              className="form-select form-select-sm"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              onKeyDown={handleKeyDown}
            >
              <option value="">Select</option>
              <option value="1">Active</option>
              <option value="2">Pending</option>
              <option value="3">Closed</option>
              <option value="4">Cancelled</option>
            </select>
          </div>

          <div className="col-auto">
            <button className="btn btn-sm btn-primary mt-1" onClick={fetchLoans}>
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="table-responsive">
        <table className="table table-sm table-bordered table-hover align-middle tablestyle">
          <thead className="table-dark">
            <tr>
              <th>S.No.</th>
              <th>Lid</th>
              <th>Cid</th>
              <th>Customer Name</th>
              <th>Amount</th>
              <th>Tenure</th>
              <th>Interest</th>
              <th>Disbursed Date</th>
              <th>Status</th>
              {privilegeList.loanDetailsView && (
                <th>Action</th>
              )}
            </tr>
          </thead>
          <tbody>
            {Array.isArray(currentRows) && currentRows.length > 0 ? (
              currentRows.map((loan, index) => (
                <tr key={loan.loan_id}>
                  <td>{indexOfFirstRow + index + 1}</td>
                  <td>{loan.loan_id}</td>
                  <td>{loan.customer_id}</td>
                  <td>{loan.borrower_name || '-'}</td>
                  <td>₹{loan.loan_amount.toLocaleString()}</td>
                  <td>{loan.tenure} days</td>
                  <td>{loan.roi}%</td>
                  <td>{loan.disbursed_date ? loan.disbursed_date.slice(0, 10) : '-'}</td>
                  <td>
                    <span
                      className={`badge rounded-pill ${loan.status_name === 'Active'
                          ? 'bg-success'
                          : loan.status_name === 'Pending'
                            ? 'bg-warning text-dark'
                            : 'bg-secondary'
                        }`}
                    >
                      {loan.status_name}
                    </span>
                  </td>
                  {privilegeList.loanDetailsView && (
                    <td>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() =>
                          (window.location.href = `#/LoanView?loanId=${loan.loan_id}`)
                        }
                      >
                        View
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="text-center text-muted">
                  No loan records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {loans.length > rowsPerPage && (
        <div className="d-flex justify-content-center mt-3">
          <div className="d-flex align-items-center overflow-auto" style={{ gap: "5px" }}>
            {/* Prev button */}
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
            >
              Prev
            </button>

            {/* Page numbers */}
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={`btn btn-sm ${
                  currentPage === i + 1 ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            {/* Next button */}
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoanList;
