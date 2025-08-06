import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();
  // Dummy fetch – replace with your real API
  useEffect(() => {
    // Example static data, replace with fetch('/api/customers')
    const dummyData = [
      {
        id: 1,
        name: 'Rahul Sharma',
        email: 'rahul@example.com',
        mobile: '9876543210',
        gender: 'Male',
        dob: '1990-05-12',
        city: 'Delhi',
        state: 'Delhi',
        status: 'Active',
      },
      {
        id: 2,
        name: 'Priya Mehta',
        email: 'priya@example.com',
        mobile: '9123456789',
        gender: 'Female',
        dob: '1993-10-23',
        city: 'Mumbai',
        state: 'Maharashtra',
        status: 'Inactive',
      },
    ];
    setCustomers(dummyData);
  }, []);

  const handleViewClick = () => {
    navigate(`/CustomerView`);
  };


  return (
    <div className="container">
      <h3 className="mb-4">All Customer List</h3>
      <div className="table-responsive">
        <table className="table tablestyle table-sm table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Customer_Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>City</th>
              <th>State</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer, index) => (
              <tr key={customer.id}>
                <td>{index + 1}</td>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.mobile}</td>
                <td>{customer.gender}</td>
                <td>{customer.dob}</td>
                <td>{customer.city}</td>
                <td>{customer.state}</td>
                <td>
                  <span
                    className={`badge rounded-pill ${
                      customer.status === 'Active'
                        ? 'bg-success'
                        : 'bg-secondary'
                    }`}
                  >
                    {customer.status}
                  </span>
                </td>
                <td>
                  {/* <button className="btn btn-sm btn-primary me-2">View</button> */}
                    <button className="btn btn-sm btn-primary me-1" onClick={handleViewClick}>View</button>
                  <button className="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
            ))}

            {customers.length === 0 && (
              <tr>
                <td colSpan="10" className="text-center text-muted">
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
