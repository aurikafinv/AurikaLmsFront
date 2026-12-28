import React, { useEffect, useState } from 'react';
import axiosInstance from '../request';
import { URL } from '../api';
import { rowsOf } from './format';
import { serverMessage } from '../serverMessage';
import Pager from './Pager';
import { useNavigate } from "react-router-dom";

const RejectLoanList = () => {
  const navigate = useNavigate();
  const [rejectedLoans, setRejectedLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  useEffect(() => {
    const fetchRejectedLoans = async () => {
      try {
        const response = await axiosInstance.get(URL.LOAN_REJECT);
        const formattedData = rowsOf(response).map((loan) => ({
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
        setError(serverMessage(error, 'The rejected loans could not be read. Please try again.'));
      } finally {
        setLoading(false);
      }
    };
    fetchRejectedLoans();
  }, []);

  // Pagination calculations
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = rejectedLoans.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(rejectedLoans.length / recordsPerPage);

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <h3 className="mb-4">Rejected Loan Applications</h3>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>S.No.</th>
              <th>Customer Name</th>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Rejection Reason</th>
              <th>Applied Date</th>
              <th>Status</th>
              <th>Action</th>
              <th>Reject Summary</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.length > 0 ? (
              currentRecords.map((loan, index) => (
                <tr key={loan.id}>
                  <td>{indexOfFirstRecord + index + 1}</td>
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
                      onClick={() => navigate(`/CustomerView?customer_id=${loan.customerId}`)}
                    >
                      View
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => navigate(`/RejectSummary?customer_id=${loan.customerId}&loan_id=${loan.id}`)}
                    >
                      Summary
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center text-muted">
                  No rejected loans found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Pager page={currentPage} pages={totalPages} onPage={setCurrentPage} />
    </div>
  );
};

export default RejectLoanList;
