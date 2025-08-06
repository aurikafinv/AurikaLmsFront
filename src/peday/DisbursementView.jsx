import React from 'react';
import { useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const DisbursementView = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const loanId = queryParams.get('loanId');

  // Dummy Data
  const customer = {
    name: 'Rahul Kumar',
    email: 'rahul@example.com',
    phone: '9876543210',
    address: 'Patna, Bihar',
    dob: '1990-05-12',
    gender: 'Male',
  };

  const loan = {
    partnerLoanId: loanId || 'LN123456',
    loanType: 'Personal Loan',
    loanAmount: 200000,
    rateOfInterest: 12,
    tenure: 24,
    loanDate: '2025-07-15',
    status: 'Active',
  };

  const disbursement = {
    disbursedAmount: 195000,
    disbursedDate: '2025-07-20',
    disbursedBy: 'Admin',
    transactionId: 'TXN098765',
    paymentMode: 'NEFT',
    bankAccount: 'XXXXXX1234',
    ifsc: 'SBIN0001234',
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Loan Disbursement Summary</h3>

      {/* Customer Info Card */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-primary text-white">Customer Information</div>
        <div className="card-body row g-3">
          <div className="col-md-6"><strong>Name:</strong> {customer.name}</div>
          <div className="col-md-6"><strong>Email:</strong> {customer.email}</div>
          <div className="col-md-6"><strong>Phone:</strong> {customer.phone}</div>
          <div className="col-md-6"><strong>Date of Birth:</strong> {customer.dob}</div>
          <div className="col-md-6"><strong>Gender:</strong> {customer.gender}</div>
          <div className="col-md-12"><strong>Address:</strong> {customer.address}</div>
        </div>
      </div>

      {/* Loan Info Card */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-dark text-white">Loan Summary</div>
        <div className="card-body row g-3">
          <div className="col-md-6">
            <label><strong>Loan ID</strong></label>
            <input className="form-control" disabled value={`#${loan.partnerLoanId}`} />
          </div>
          <div className="col-md-6">
            <label><strong>Loan Type</strong></label>
            <input className="form-control" disabled value={loan.loanType} />
          </div>
          <div className="col-md-6">
            <label><strong>Loan Amount</strong></label>
            <input className="form-control" disabled value={`₹${loan.loanAmount.toLocaleString()}`} />
          </div>
          <div className="col-md-6">
            <label><strong>Interest Rate</strong></label>
            <input className="form-control" disabled value={`${loan.rateOfInterest}%`} />
          </div>
          <div className="col-md-6">
            <label><strong>Tenure</strong></label>
            <input className="form-control" disabled value={`${loan.tenure} months`} />
          </div>
          <div className="col-md-6">
            <label><strong>Status</strong></label>
            <input
              className={`form-control fw-bold text-white ${loan.status === "Active" ? "bg-success" : "bg-secondary"}`}
              disabled
              value={loan.status}
            />
          </div>
          <div className="col-md-6">
            <label><strong>Loan Date</strong></label>
            <input className="form-control" disabled value={loan.loanDate} />
          </div>
        </div>
      </div>

      {/* Disbursement Details Card */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-success text-white">Disbursement Details</div>
        <div className="card-body row g-3">
          <div className="col-md-6">
            <label><strong>Disbursed Amount</strong></label>
            <input className="form-control" disabled value={`₹${disbursement.disbursedAmount.toLocaleString()}`} />
          </div>
          <div className="col-md-6">
            <label><strong>Disbursed Date</strong></label>
            <input className="form-control" disabled value={disbursement.disbursedDate} />
          </div>
          <div className="col-md-6">
            <label><strong>Disbursed By</strong></label>
            <input className="form-control" disabled value={disbursement.disbursedBy} />
          </div>
          <div className="col-md-6">
            <label><strong>Transaction ID</strong></label>
            <input className="form-control" disabled value={disbursement.transactionId} />
          </div>
          <div className="col-md-6">
            <label><strong>Payment Mode</strong></label>
            <input className="form-control" disabled value={disbursement.paymentMode} />
          </div>
          <div className="col-md-6">
            <label><strong>Bank Account</strong></label>
            <input className="form-control" disabled value={disbursement.bankAccount} />
          </div>
          <div className="col-md-6">
            <label><strong>IFSC Code</strong></label>
            <input className="form-control" disabled value={disbursement.ifsc} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisbursementView;
