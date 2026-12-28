import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axiosInstance from '../request';
import { URL } from "../api";
import getPrivilegeList from "./PrivilegeList";
import Pager from "./Pager";
import { rowsOf } from "./format";
import { serverMessage } from "../serverMessage";

// customer_status_id of the backend
const STATUSES = { 1: "Pending", 2: "Under Review", 3: "Approved", 4: "Rejected" };
const statusIdOf = (word) => Object.keys(STATUSES).find((id) => STATUSES[id].toLowerCase() === String(word || "").toLowerCase()) || "";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const navigate = useNavigate();
  // The status is in the address (?status=Approved), so the dashboard can open the list filtered. The backend
  // has no status filter for customers: the rows are filtered here.
  const [query, setQuery] = useSearchParams();
  const status = statusIdOf(query.get('status'));

  const privilegeList = getPrivilegeList();
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [selectedLoanId, setSelectedLoanId] = useState(null);

  const fetchComments = async (customer_id) => {
    try {
      const res = await axiosInstance.get(URL.Comment_GET, {
        params: { customer_id },
      });

      const data = rowsOf(res);
      setComments(data);
      setSelectedCustomerId(customer_id);
      setSelectedLoanId(data.length > 0 ? data[0].loan_id : null);
      setShowComments(true);
    } catch (error) {
      setError(serverMessage(error, "The comments could not be read."));
    }
  };

  const fetchCustomers = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filterType === 'customer_id') params.customer_id = filterValue;
      if (filterType === 'pan_number') params.pan_number = filterValue;
      if (filterType === 'phone_number') params.phone_number = filterValue;

      const res = await axiosInstance.get(URL.GET_ALL, { params });
      setCustomers(rowsOf(res));
      setCurrentPage(1);
    } catch (error) {
      setError(serverMessage(error, "The customers could not be read. Please try again."));
      setCustomers([]);
    } finally {
      setLoading(false);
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

  const shown = status ? customers.filter((c) => String(c.customer_status_id) === status) : customers;

  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentCustomers = shown.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(shown.length / rowsPerPage);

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
            <label className="form-label" htmlFor="customer-status">Status</label>
            <select
              id="customer-status"
              className="form-select form-select-sm"
              value={status}
              onChange={(e) => { setCurrentPage(1); setQuery(e.target.value ? { status: STATUSES[e.target.value] } : {}); }}
            >
              <option value="">All</option>
              {Object.entries(STATUSES).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </div>

          <div className="col-auto">
            <button className="btn btn-sm btn-primary mt-1" onClick={fetchCustomers}>
              Search
            </button>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger py-2">{error}</div>}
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
            {shown.length === 0 && (
              <tr>
                <td colSpan="12" className="text-center text-muted">
                  {loading ? 'Loading…' : 'No customers found.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <Pager page={currentPage} pages={totalPages} onPage={setCurrentPage} />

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
