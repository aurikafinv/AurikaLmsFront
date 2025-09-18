import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axiosInstance from '../request';
import { URL } from "../api";
import getPrivilegeList from "./PrivilegeList";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [status, setStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10; // 👈 show 10 rows per page

  const navigate = useNavigate();
  const location = useLocation();

  const privilegeList = getPrivilegeList();
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [selectedLoanId, setSelectedLoanId] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const statusParam = params.get("status");

    if (statusParam) {
      setStatus(statusParam);   // 👈 set status filter from Dashboard
    }

    fetchCustomers();
  }, [location.search]);

  const fetchComments = async (customer_id) => {
    try {
      const res = await axiosInstance.get(URL.Comment_GET, {
        params: { customer_id },
      });

      const data = Array.isArray(res.data) ? res.data : [];
      setComments(data);
      setSelectedCustomerId(customer_id);
      setSelectedLoanId(data.length > 0 ? data[0].loan_id : null);
      setShowComments(true);
    } catch (error) {
      console.error("Failed to fetch comments:", error);
      setComments([]);
      setSelectedLoanId(null);
    }
  };

  const fetchCustomers = async () => {
    try {
      const params = {};
      if (filterType === 'customer_id') params.customer_id = filterValue;
      if (filterType === 'pan_number') params.pan_number = filterValue;
      if (filterType === 'phone_number') params.phone_number = filterValue;
      if (status !== '') params.is_active = status;

      const res = await axiosInstance.get(URL.GET_ALL, { params });
      setCustomers(Array.isArray(res.data) ? res.data : []);
      setCurrentPage(1); // 👈 reset to first page when fetching
    } catch (error) {
      console.error("Failed to fetch customers:", error);
      setCustomers([]);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      fetchCustomers();
    }
  };

  const handleViewClick = (customer_id) => {
    navigate(`/CustomerView?customer_id=${customer_id}`);
  };

  // --- Pagination Logic ---
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentCustomers = customers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(customers.length / rowsPerPage);

  return (
    <div className="container">
      <h3 className="mb-4">All Customer List</h3>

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
              <option value="customer_id">Customer ID</option>
              <option value="pan_number">PAN Number</option>
              <option value="phone_number">Phone Number</option>
            </select>
          </div>

          {filterType && (
            <div className="col-auto">
              <label className="form-label">
                {filterType === 'customer_id'
                  ? 'Customer ID'
                  : filterType === 'pan_number'
                    ? 'PAN Number'
                    : 'Phone Number'}
              </label>
              <input
                type={filterType === 'customer_id' ? 'number' : 'text'}
                className="form-control form-control-sm"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
          )}

          <div className="col-auto">
            <button className="btn btn-sm btn-primary mt-1" onClick={fetchCustomers}>
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="table-responsive" style={{ overflowX: 'auto', whiteSpace: 'nowrap' }}>
        <table className="table tablestyle table-sm table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>S No.</th>
              <th>Cid</th>
              <th>Borrower Name</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Phone No.</th>
              <th>PAN Number</th>
              <th>Pin Code</th>
              <th>Status</th>
              <th>Registration Date</th>
              {privilegeList.customerDetailsView && (
                <th>Action</th>
              )}
            </tr>
          </thead>
          <tbody>
            {currentCustomers.map((customer, index) => (
              <tr key={customer.customer_id || index}>
                <td>{indexOfFirst + index + 1}</td>
                <td>{customer.customer_id || '-'}</td>
                <td>{customer.full_name || '-'}</td>
                <td>{customer.gender || '-'}</td>
                <td>{customer.dob || '-'}</td>
                <td>{customer.phone_number || '-'}</td>
                <td>{customer.pan_number || '-'}</td>
                <td>{customer.pin_code || '-'}</td>
                <td>{customer.status || '-'}</td>
                <td>{customer.created_date || '-'}</td>
                {privilegeList.customerDetailsView && (
                  <td>
                    <button
                      className="btn btn-sm btn-primary me-1"
                      onClick={() => handleViewClick(customer.customer_id)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => fetchComments(customer.customer_id)}
                    >
                      Comments
                    </button>
                  </td>
                )}
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td colSpan="12" className="text-center text-muted">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination Controls */}
        {/* Pagination Controls */}
{customers.length > rowsPerPage && (
  <div className="d-flex justify-content-center mt-3">
    <div
      className="d-flex align-items-center overflow-auto"
      style={{ maxWidth: "100%", gap: "5px" }}
    >
      {/* Prev button */}
      <button
        className="btn btn-sm btn-outline-primary"
        onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
        disabled={currentPage === 1}
      >
        Prev
      </button>

      {/* Page numbers (scrollable) */}
      <div className="d-flex overflow-auto" style={{ gap: "5px" }}>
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
      </div>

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


        {/* Comments Modal */}
        {showComments && (
          <>
            <div
              className="modal-backdrop fade show"
              style={{ backdropFilter: "blur(4px)" }}
            ></div>

            <div className="modal d-block" tabIndex="-1">
              <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">
                      Comments - Customer ID: {selectedCustomerId}, Loan ID:{" "}
                      {selectedLoanId || "-"}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setShowComments(false)}
                    ></button>
                  </div>
                  <div className="modal-body">
                    {comments.length > 0 ? (
                      comments.map((c) => (
                        <div key={c.id} className="border rounded p-2 mb-2 bg-light">
                          <div>
                            <strong>Date:</strong> {c.create_date} &nbsp; | &nbsp;
                            <strong>By:</strong> {c.commented_by_username}
                          </div>
                          <div>
                            <strong>Comment:</strong> {c.comment}
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted">No comments available.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CustomerList;
