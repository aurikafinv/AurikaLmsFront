import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../request';
import { URL } from "../api";
import getPrivilegeList from "./PrivilegeList";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  const privilegeList = getPrivilegeList();

  const fetchCustomers = async () => {
    try {
      const params = {};
      if (filterType === 'customer_id') params.customer_id = filterValue;
      if (filterType === 'pan_number') params.pan_number = filterValue;
      if (filterType === 'phone_number') params.phone_number = filterValue;
      if (status !== '') params.is_active = status;

      const res = await axiosInstance.get(URL.GET_ALL, { params });
      setCustomers(Array.isArray(res.data) ? res.data : []);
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

  console.log('privilegeList:', getPrivilegeList);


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
            <label className="form-label">Status</label>
            <select
              className="form-select form-select-sm"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              onKeyDown={handleKeyDown}
            >
              <option value="">Select</option>
              <option value="1">Active</option>
              <option value="0">Inactive</option>
            </select>
          </div>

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
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer, index) => (
              <tr key={customer.customer_id || index}>
                <td>{index + 1}</td>
                <td>{customer.customer_id || '-'}</td>
                <td>{customer.full_name || '-'}</td>
                <td>{customer.gender || '-'}</td>
                <td>{customer.dob || '-'}</td>
                <td>{customer.phone_number || '-'}</td>
                <td>{customer.pan_number || '-'}</td>
                <td>{customer.pin_code || '-'}</td>
                <td>
                  <span
                    className={`badge rounded-pill ${
                      customer.status === 1
                        ? 'bg-success'
                        : customer.status === 2
                        ? 'bg-warning text-dark'
                        : 'bg-secondary'
                    }`}
                  >
                    {customer.status === 1
                      ? 'Active'
                      : customer.status === 2
                      ? 'Inactive'
                      : ''}
                  </span>
                </td>
                <td>{customer.created_date || '-'}</td>
                <td>
                   {privilegeList.customerDetailsView && (
                  <button
                    className="btn btn-sm btn-primary me-1"
                    onClick={() => handleViewClick(customer.customer_id)}
                  >
                    View
                  </button>
                   )}
                </td>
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
      </div>
    </div>
  );
};

export default CustomerList;
