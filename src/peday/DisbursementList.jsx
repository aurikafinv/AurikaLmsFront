// import React, { useEffect, useState } from 'react';

// const DisbursementList = () => {
//   const [disbursements, setDisbursements] = useState([]);

//   useEffect(() => {
//     // Replace with real API call later
//     const dummyData = [
//       {
//         id: 1,
//         customerName: 'Amit Verma',
//         loanId: 'LN2025',
//         disbursedDate: '2025-08-04',
//         amount: 15000,
//         status: 'Disbursed',
//         mode: 'Bank Transfer',
//       },
//       {
//         id: 2,
//         customerName: 'Sneha Reddy',
//         loanId: 'LN2026',
//         disbursedDate: '2025-08-01',
//         amount: 12000,
//         status: 'Pending',
//         mode: 'Cash',
//       },
//     ];
//     setDisbursements(dummyData);
//   }, []);

//   return (
//     <div className="container">
//       <h3 className="mb-4">Disbursement List</h3>
//       <div className="table-responsive">
//         <table className="table table-bordered table-hover align-middle">
//           <thead className="table-dark">
//             <tr>
//               <th>#</th>
//               <th>Customer Name</th>
//               <th>Loan ID</th>
//               <th>Disbursed Date</th>
//               <th>Amount</th>
//               <th>Mode</th>
//               <th>Status</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {disbursements.map((item, index) => (
//               <tr key={item.id}>
//                 <td>{index + 1}</td>
//                 <td>{item.customerName}</td>
//                 <td>{item.loanId}</td>
//                 <td>{item.disbursedDate}</td>
//                 <td>₹{item.amount}</td>
//                 <td>{item.mode}</td>
//                 <td>
//                   <span
//                     className={`badge rounded-pill ${
//                       item.status === 'Disbursed'
//                         ? 'bg-success'
//                         : item.status === 'Pending'
//                         ? 'bg-warning text-dark'
//                         : 'bg-secondary'
//                     }`}
//                   >
//                     {item.status}
//                   </span>
//                 </td>
//                 <td>
//                   <button className="btn btn-sm btn-primary me-2" onClick={() => (window.location.href = `#/DisbursementView?loanId=${item.loanId}`) }>View</button>
//                   <button className="btn btn-sm btn-danger">Delete</button>
//                 </td>
//               </tr>
//             ))}

//             {disbursements.length === 0 && (
//               <tr>
//                 <td colSpan="8" className="text-center text-muted">
//                   No disbursement records found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default DisbursementList;




import React, { useEffect, useState } from "react";
import {
  Spinner,
  Button,
  Input,
  Form,
  Label,
} from "reactstrap";
import axiosInstance from '../request';
import { URL } from '../api'; 

const DisbursementList = () => {
  const [disbursements, setDisbursements] = useState([]);
  const [loading, setLoading] = useState(false);

  // Use camelCase keys to match backend query params exactly
  const [filterType, setFilterType] = useState("customerId");
  const [filterValue, setFilterValue] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Format date as yyyy-MM-dd which your backend expects
  const formatDateForAPI = (dateString) => {
    if (!dateString) return "";
    return dateString; // assuming input type="date" gives yyyy-MM-dd already
  };

const fetchDisbursements = async (filters = {}) => {
  setLoading(true);
  try {
    // Convert filters object into query params string
    const params = new URLSearchParams(filters).toString();
    // Append query params if any
    const url = params ? `${URL.DISBURSAL_LIST}?${params}` : URL.DISBURSAL_LIST;

    // Call the API
    const response = await axiosInstance.get(url);

    // Ensure response.data is an array before setting state
    setDisbursements(Array.isArray(response.data) ? response.data : []);
  } catch (error) {
    console.error('Error fetching disbursal data', error);
    setDisbursements([]);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchDisbursements();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const filters = {};

    if (filterValue.trim()) filters[filterType] = filterValue.trim();

    if (fromDate) filters.fromDate = formatDateForAPI(fromDate);
    if (toDate) filters.toDate = formatDateForAPI(toDate);

    fetchDisbursements(filters);
  };

  // Map filter type to label
  const currentLabel = {
    customerId: "Customer ID",
    loanId: "Loan ID",
  }[filterType];

  return (
    <div className="container" style={{ fontSize: "14px" }}>
      <h3 className="mb-4">Disbursement List</h3>

      {/* Filter Form */}
      <Form onSubmit={handleSearch} className="mb-3">
        <div className="row g-3">
          <div className="col-md-2">
            <Label className="form-label fw-bold">Filter Type</Label>
            <Input
              type="select"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              bsSize="sm"
            >
              <option value="customerId">Customer ID</option>
              <option value="loanId">Loan ID</option>
            </Input>
          </div>

          <div className="col-md-3">
            <Label className="form-label fw-bold">{currentLabel}</Label>
            <Input
              type="text"
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              placeholder={`Enter ${currentLabel}`}
              bsSize="sm"
            />
          </div>

          <div className="col-md-2">
            <Label className="form-label fw-bold">From Date</Label>
            <Input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              bsSize="sm"
            />
          </div>

          <div className="col-md-2">
            <Label className="form-label fw-bold">To Date</Label>
            <Input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              bsSize="sm"
            />
          </div>

          <div className="col-md-2 d-flex align-items-end">
            <Button color="primary" type="submit" size="sm">
              Search
            </Button>
          </div>
        </div>
      </Form>

      {/* Loading */}
      {loading ? (
        <div className="d-flex align-items-center mt-3" style={{ gap: 8 }}>
          <Spinner size="sm" /> <span>Loading disbursement list...</span>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>S.No.</th>
                <th>Loan ID</th>
                <th>Customer ID</th>
                <th>Approved Amount</th>
                <th>Disbursal Amount</th>
                <th>Status</th>
                <th>Create Date</th>
                <th>Update Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {disbursements.length > 0 ? (
                disbursements.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.loan_id}</td>
                    <td>{item.customer_id}</td>
                    <td>₹{item.approved_amt?.toLocaleString() || "0"}</td>
                    <td>₹{item.disbursal_amt?.toLocaleString() || "0"}</td>
                    <td>
                      <span
                        className={`badge rounded-pill ${
                          item.disbursal_status === "Approved"
                            ? "bg-success"
                            : item.disbursal_status === "Pending"
                            ? "bg-warning text-dark"
                            : "bg-secondary"
                        }`}
                      >
                        {item.disbursal_status}
                      </span>
                    </td>
                    <td>
                      {item.create_date
                        ? new Date(item.create_date).toLocaleDateString()
                        : "-"}
                    </td>
                    <td>
                      {item.update_date
                        ? new Date(item.update_date).toLocaleDateString()
                        : "-"}
                    </td>
                    <td>
                      <button
                       className="btn btn-sm btn-primary me-2"
                       onClick={() =>
                         window.location.href = `#/DisbursementView?loanId=${item.loan_id}&customerId=${item.customer_id}`
                               }
                                  >
                            View
                            </button>

                     
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="text-center text-muted">
                    No disbursement records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DisbursementList;
