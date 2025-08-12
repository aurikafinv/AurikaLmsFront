// import React from 'react';
// import { useLocation } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const DisbursementView = () => {
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const loanId = queryParams.get('loanId');

//   // Dummy Data
//   const customer = {
//     name: 'Rahul Kumar',
//     email: 'rahul@example.com',
//     phone: '9876543210',
//     address: 'Patna, Bihar',
//     dob: '1990-05-12',
//     gender: 'Male',
//   };

//   const loan = {
//     partnerLoanId: loanId || 'LN123456',
//     loanType: 'Personal Loan',
//     loanAmount: 200000,
//     rateOfInterest: 12,
//     tenure: 24,
//     loanDate: '2025-07-15',
//     status: 'Active',
//   };

//   const disbursement = {
//     disbursedAmount: 195000,
//     disbursedDate: '2025-07-20',
//     disbursedBy: 'Admin',
//     transactionId: 'TXN098765',
//     paymentMode: 'NEFT',
//     bankAccount: 'XXXXXX1234',
//     ifsc: 'SBIN0001234',
//   };

//   return (
//     <div className="container mt-4">
//       <h3 className="mb-4">Loan Disbursement Summary</h3>

//       {/* Customer Info Card */}
//       <div className="card mb-4 shadow-sm">
//         <div className="card-header bg-primary text-white">Customer Information</div>
//         <div className="card-body row g-3">
//           <div className="col-md-6"><strong>Name:</strong> {customer.name}</div>
//           <div className="col-md-6"><strong>Email:</strong> {customer.email}</div>
//           <div className="col-md-6"><strong>Phone:</strong> {customer.phone}</div>
//           <div className="col-md-6"><strong>Date of Birth:</strong> {customer.dob}</div>
//           <div className="col-md-6"><strong>Gender:</strong> {customer.gender}</div>
//           <div className="col-md-12"><strong>Address:</strong> {customer.address}</div>
//         </div>
//       </div>

//       {/* Loan Info Card */}
//       <div className="card mb-4 shadow-sm">
//         <div className="card-header bg-dark text-white">Loan Summary</div>
//         <div className="card-body row g-3">
//           <div className="col-md-6">
//             <label><strong>Loan ID</strong></label>
//             <input className="form-control" disabled value={`#${loan.partnerLoanId}`} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Loan Type</strong></label>
//             <input className="form-control" disabled value={loan.loanType} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Loan Amount</strong></label>
//             <input className="form-control" disabled value={`₹${loan.loanAmount.toLocaleString()}`} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Interest Rate</strong></label>
//             <input className="form-control" disabled value={`${loan.rateOfInterest}%`} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Tenure</strong></label>
//             <input className="form-control" disabled value={`${loan.tenure} months`} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Status</strong></label>
//             <input
//               className={`form-control fw-bold text-white ${loan.status === "Active" ? "bg-success" : "bg-secondary"}`}
//               disabled
//               value={loan.status}
//             />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Loan Date</strong></label>
//             <input className="form-control" disabled value={loan.loanDate} />
//           </div>
//         </div>
//       </div>

//       {/* Disbursement Details Card */}
//       <div className="card mb-4 shadow-sm">
//         <div className="card-header bg-success text-white">Disbursement Details</div>
//         <div className="card-body row g-3">
//           <div className="col-md-6">
//             <label><strong>Disbursed Amount</strong></label>
//             <input className="form-control" disabled value={`₹${disbursement.disbursedAmount.toLocaleString()}`} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Disbursed Date</strong></label>
//             <input className="form-control" disabled value={disbursement.disbursedDate} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Disbursed By</strong></label>
//             <input className="form-control" disabled value={disbursement.disbursedBy} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Transaction ID</strong></label>
//             <input className="form-control" disabled value={disbursement.transactionId} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Payment Mode</strong></label>
//             <input className="form-control" disabled value={disbursement.paymentMode} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>Bank Account</strong></label>
//             <input className="form-control" disabled value={disbursement.bankAccount} />
//           </div>
//           <div className="col-md-6">
//             <label><strong>IFSC Code</strong></label>
//             <input className="form-control" disabled value={disbursement.ifsc} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DisbursementView;


import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axiosInstance from '../request';
import 'bootstrap/dist/css/bootstrap.min.css';

const DisbursementView = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const loanId = queryParams.get('loanId');
  const customerId = queryParams.get('customerId');

  const [customer, setCustomer] = useState({});
  const [loan, setLoan] = useState({});
  const [disbursal, setDisbursal] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (loanId && customerId) {
      fetchData();
    }
  }, [loanId, customerId]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(
        `http://localhost:8095/disbursal/disbursal_view?customerId=${customerId}&loanId=${loanId}`
      );
      setCustomer(res.data.customer || {});
      setLoan(res.data.loan || {});
      setDisbursal(res.data.disbursal || {});
    } catch (error) {
      console.error('Error fetching disbursal view', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container mt-4">Loading disbursement details...</div>;
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Loan Disbursement Summary</h3>

     {/* Customer Info */}
<div className="card mb-4 shadow-sm">
  <div className="card-header bg-primary text-white">Customer Information</div>
  <div className="card-body row g-3">
    <div className="col-md-6"><strong>Full Name:</strong> {customer.full_name || '-'}</div>
    <div className="col-md-6"><strong>Father's Name:</strong> {customer.father_name || '-'}</div>
    <div className="col-md-6"><strong>Spouse Name:</strong> {customer.spouse_name || '-'}</div>
    <div className="col-md-6"><strong>Date of Birth:</strong> {customer.date_of_birth || '-'}</div>
    <div className="col-md-6"><strong>Gender:</strong> {customer.gender || '-'}</div>
    <div className="col-md-6"><strong>Marital Status:</strong> {customer.marital_status || '-'}</div>
    <div className="col-md-6"><strong>Phone Number:</strong> {customer.phone_number || '-'}</div>
    <div className="col-md-6"><strong>Email:</strong> {customer.email || '-'}</div>
    <div className="col-md-6"><strong>Aadhaar Number:</strong> {customer.aadhaar_number || '-'}</div>
    <div className="col-md-6"><strong>PAN Number:</strong> {customer.pan_number || '-'}</div>
    <div className="col-md-6"><strong>PIN Code:</strong> {customer.pin_code || '-'}</div>
    <div className="col-md-6"><strong>City ID:</strong> {customer.city_id || '-'}</div>
    <div className="col-md-6"><strong>Occupation:</strong> {customer.occupation || '-'}</div>
    <div className="col-md-6"><strong>Source:</strong> {customer.source || '-'}</div>
    <div className="col-md-12"><strong>Address:</strong> {customer.address || '-'}</div>
    <div className="col-md-6"><strong>Status:</strong> {customer.status || '-'}</div>
    <div className="col-md-6"><strong>Created Date:</strong> {customer.created_date || '-'}</div>
    <div className="col-md-6"><strong>Updated Date:</strong> {customer.update_date || '-'}</div>
  </div>
</div>

     {/* Loan Info Card */}
<div className="card mb-4 shadow-sm">
  <div className="card-header bg-dark text-white">Loan Summary</div>
  <div className="card-body row g-3">

    <div className="col-md-6">
      <label><strong>Loan ID</strong></label>
      <input className="form-control" disabled value={`#${loan.id || ''}`} />
    </div>

    <div className="col-md-6">
      <label><strong>Customer ID</strong></label>
      <input className="form-control" disabled value={loan.customer_id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Loan Type</strong></label>
      <input className="form-control" disabled value={loan.product_name || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Product ID</strong></label>
      <input className="form-control" disabled value={loan.product_id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Loan Amount</strong></label>
      <input className="form-control" disabled value={`₹${loan.amount?.toLocaleString() || '0'}`} />
    </div>

    <div className="col-md-6">
      <label><strong>Disbursed Amount</strong></label>
      <input className="form-control" disabled value={`₹${loan.disbursed_amount?.toLocaleString() || '0'}`} />
    </div>

    <div className="col-md-6">
      <label><strong>Interest Rate (ROI)</strong></label>
      <input className="form-control" disabled value={`${loan.roi || 0}%`} />
    </div>

    <div className="col-md-6">
      <label><strong>APR</strong></label>
      <input className="form-control" disabled value={`${loan.apr || 0}%`} />
    </div>

    <div className="col-md-6">
      <label><strong>ROI Type</strong></label>
      <input className="form-control" disabled value={loan.roi_type || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Tenure</strong></label>
      <input className="form-control" disabled value={`${loan.tenure || 0} months`} />
    </div>

    <div className="col-md-6">
      <label><strong>Number of EMI</strong></label>
      <input className="form-control" disabled value={loan.number_of_emi || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>EMI Amount</strong></label>
      <input className="form-control" disabled value={`₹${loan.emi_amount?.toLocaleString() || '0'}`} />
    </div>

    <div className="col-md-6">
      <label><strong>EMI Date</strong></label>
      <input className="form-control" disabled value={loan.emi_date || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Repayment Type</strong></label>
      <input className="form-control" disabled value={loan.repayment_type || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>UTM Source</strong></label>
      <input className="form-control" disabled value={loan.utm_source || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>UTR</strong></label>
      <input className="form-control" disabled value={loan.utr || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Mandate ID</strong></label>
      <input className="form-control" disabled value={loan.mandate_id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>UMRN Number</strong></label>
      <input className="form-control" disabled value={loan.umrn_number || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Other Deduction</strong></label>
      <input className="form-control" disabled value={loan.other_deduction || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Other Deduction Type</strong></label>
      <input className="form-control" disabled value={loan.other_deduction_type || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Broken Days</strong></label>
      <input className="form-control" disabled value={loan.broken_days || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Broken Amount</strong></label>
      <input className="form-control" disabled value={`₹${loan.broken_amount?.toLocaleString() || '0'}`} />
    </div>

    <div className="col-md-6">
      <label><strong>Processing Fee</strong></label>
      <input className="form-control" disabled value={`₹${loan.processing_fee?.toLocaleString() || '0'}`} />
    </div>

    <div className="col-md-6">
      <label><strong>Processing Fee Charge</strong></label>
      <input className="form-control" disabled value={`₹${loan.processing_fee_charge?.toLocaleString() || '0'}`} />
    </div>

    <div className="col-md-6">
      <label><strong>Collection Fee</strong></label>
      <input className="form-control" disabled value={`₹${loan.collection_fee?.toLocaleString() || '0'}`} />
    </div>

    <div className="col-md-6">
      <label><strong>Approved Date</strong></label>
      <input className="form-control" disabled value={loan.approved_date || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Disbursed Date</strong></label>
      <input className="form-control" disabled value={loan.disbursed_date || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Close Date</strong></label>
      <input className="form-control" disabled value={loan.close_date || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Status</strong></label>
      <input
        className={`form-control fw-bold text-white ${loan.status === 2 ? "bg-success" : "bg-secondary"}`}
        disabled
        value={loan.status === 2 ? "Approved" : loan.status}
      />
    </div>

    <div className="col-md-6">
      <label><strong>Customer Status</strong></label>
      <input className="form-control" disabled value={loan.customer_status || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Create Date</strong></label>
      <input className="form-control" disabled value={loan.create_date || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Update Date</strong></label>
      <input className="form-control" disabled value={loan.update_date || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Type</strong></label>
      <input className="form-control" disabled value={loan.type || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>SGST</strong></label>
      <input className="form-control" disabled value={loan.s_gst || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>CGST</strong></label>
      <input className="form-control" disabled value={loan.c_gst || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>IGST</strong></label>
      <input className="form-control" disabled value={loan.i_gst || ''} />
    </div>

  </div>
</div>


      {/* Disbursement Details Card */}
<div className="card mb-4 shadow-sm">
  <div className="card-header bg-success text-white">Disbursement Details</div>
  <div className="card-body row g-3">

    <div className="col-md-6">
      <label><strong>Disbursement ID</strong></label>
      <input className="form-control" disabled value={disbursal.id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Payout ID</strong></label>
      <input className="form-control" disabled value={disbursal.payout_id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Loan ID</strong></label>
      <input className="form-control" disabled value={disbursal.loan_id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Customer ID</strong></label>
      <input className="form-control" disabled value={disbursal.customer_id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Approved Amount</strong></label>
      <input className="form-control" disabled value={`₹${disbursal.approved_amt?.toLocaleString() || '0'}`} />
    </div>

    <div className="col-md-6">
      <label><strong>Disbursed Amount</strong></label>
      <input className="form-control" disabled value={`₹${disbursal.amt?.toLocaleString() || '0'}`} />
    </div>

    <div className="col-md-6">
      <label><strong>Status</strong></label>
      <input
        className={`form-control fw-bold text-white ${disbursal.status === "Approved" ? "bg-success" : "bg-secondary"}`}
        disabled
        value={disbursal.status || ''}
      />
    </div>

    <div className="col-md-6">
      <label><strong>Status Code</strong></label>
      <input className="form-control" disabled value={disbursal.status_code || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>UTR</strong></label>
      <input className="form-control" disabled value={disbursal.utr || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Tracking ID</strong></label>
      <input className="form-control" disabled value={disbursal.tracking_id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Fund Account ID</strong></label>
      <input className="form-control" disabled value={disbursal.fund_account_id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Contact ID</strong></label>
      <input className="form-control" disabled value={disbursal.contact_id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Checker ID</strong></label>
      <input className="form-control" disabled value={disbursal.checker_id || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Checker Date</strong></label>
      <input className="form-control" disabled value={disbursal.checker_date || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Date</strong></label>
      <input className="form-control" disabled value={disbursal.date || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Description</strong></label>
      <input className="form-control" disabled value={disbursal.description || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Notes Key 1</strong></label>
      <input className="form-control" disabled value={disbursal.notes_key1 || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Failed Reason</strong></label>
      <input className="form-control" disabled value={disbursal.failed_reason || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Create Date</strong></label>
      <input className="form-control" disabled value={disbursal.create_date || ''} />
    </div>

    <div className="col-md-6">
      <label><strong>Update Date</strong></label>
      <input className="form-control" disabled value={disbursal.update_date || ''} />
    </div>

  </div>
</div>
    </div>
  );
};

export default DisbursementView;
