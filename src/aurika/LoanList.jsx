import React, { useEffect, useState } from 'react';
import { URL } from '../api';
import axiosInstance from '../request';
import getPrivilegeList from "./PrivilegeList";
import Pager from "./Pager";
import { fmtDate, inr } from "./format";
import { loanLabel } from "./loanStatus";
import { serverMessage } from "../serverMessage";

const LoanList = () => {
  const [loans, setLoans] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [disbursedDate, setDisbursedDate] = useState('');
  const [status, setStatus] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(10);

  const [error, setError] = useState('');
  const privilegeList = getPrivilegeList();

  const fetchLoans = async () => {
    setError('');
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
      setError(serverMessage(error, 'The loans could not be read. Please try again.'));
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
              <option value="1">Approved, waiting for payout</option>
              <option value="2">Pending</option>
              <option value="3">Closed</option>
              <option value="4">Rejected</option>
              <option value="5">Active (disbursed)</option>
            </select>
          </div>

          <div className="col-auto">
            <button className="btn btn-sm btn-primary mt-1" onClick={fetchLoans}>
              Search
            </button>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger py-2">{error}</div>}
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
                  <td>{inr(loan.loan_amount)}</td>
                  <td>{loan.tenure} days</td>
                  <td>{loan.roi}%</td>
                  <td>{fmtDate(loan.disbursed_date)}</td>
                  <td>
                    <span className={`badge ${loanLabel(loan).color}`}>{loanLabel(loan).text}</span>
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
      <Pager page={currentPage} pages={totalPages} onPage={setCurrentPage} />
    </div>
  );
};

export default LoanList;
