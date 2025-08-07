// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const CustomerList = () => {
//   const [customers, setCustomers] = useState([]);
//   const navigate = useNavigate();
//   // Dummy fetch – replace with your real API
//   useEffect(() => {
//     // Example static data, replace with fetch('/api/customers')
//     const dummyData = [
//       {
//         id: 1,
//         name: 'Rahul Sharma',
//         email: 'rahul@example.com',
//         mobile: '9876543210',
//         gender: 'Male',
//         dob: '1990-05-12',
//         city: 'Delhi',
//         state: 'Delhi',
//         status: 'Active',
//       },
//       {
//         id: 2,
//         name: 'Priya Mehta',
//         email: 'priya@example.com',
//         mobile: '9123456789',
//         gender: 'Female',
//         dob: '1993-10-23',
//         city: 'Mumbai',
//         state: 'Maharashtra',
//         status: 'Inactive',
//       },
//     ];
//     setCustomers(dummyData);
//   }, []);

//   const handleViewClick = () => {
//     navigate(`/CustomerView`);
//   };


//   return (
//     <div className="container">
//       <h3 className="mb-4">All Customer List</h3>
//       <div className="table-responsive">
//         <table className="table tablestyle table-sm table-bordered table-hover align-middle">
//           <thead className="table-dark">
//             <tr>
//               <th>#</th>
//               <th>Customer_Name</th>
//               <th>Email</th>
//               <th>Mobile</th>
//               <th>Gender</th>
//               <th>DOB</th>
//               <th>City</th>
//               <th>State</th>
//               <th>Status</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {customers.map((customer, index) => (
//               <tr key={customer.id}>
//                 <td>{index + 1}</td>
//                 <td>{customer.name}</td>
//                 <td>{customer.email}</td>
//                 <td>{customer.mobile}</td>
//                 <td>{customer.gender}</td>
//                 <td>{customer.dob}</td>
//                 <td>{customer.city}</td>
//                 <td>{customer.state}</td>
//                 <td>
//                   <span
//                     className={`badge rounded-pill ${
//                       customer.status === 'Active'
//                         ? 'bg-success'
//                         : 'bg-secondary'
//                     }`}
//                   >
//                     {customer.status}
//                   </span>
//                 </td>
//                 <td>
//                   {/* <button className="btn btn-sm btn-primary me-2">View</button> */}
//                     <button className="btn btn-sm btn-primary me-1" onClick={handleViewClick}>View</button>
//                   <button className="btn btn-sm btn-danger">Delete</button>
//                 </td>
//               </tr>
//             ))}

//             {customers.length === 0 && (
//               <tr>
//                 <td colSpan="10" className="text-center text-muted">
//                   No customers found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../request';
import { URL } from "../api";

const occupationLabels = {
  1: "Salaried",
  2: "Self Employed",
  3: "Business Owner",
  4: "Freelancer",
  5: "Professional",
};

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [filters, setFilters] = useState({
    customer_id: '',
    pan_number: '',
    phone_number: '',
  });
  const navigate = useNavigate();

  const fetchCustomers = async () => {
  try {
    const params = {};

    if (filters.customer_id) params.customer_id = filters.customer_id;
    if (filters.pan_number) params.pan_number = filters.pan_number;
    if (filters.phone_number) params.phone_number = filters.phone_number;

    const res = await axiosInstance.get(URL.GET_ALL, { params });
    setCustomers(Array.isArray(res.data) ? res.data : []);
  } catch (error) {
    console.error("Failed to fetch customers:", error);
    setCustomers([]); // fallback in case of error
  }
};


  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCustomers();
  };

  const handleViewClick = () => {
    navigate(`/CustomerView`);
  };

  return (
    <div className="container">
      <h3 className="mb-4">All Customer List</h3>

      {/* Filter Form */}
      <form className="row g-2 mb-3" onSubmit={handleSearch}>
        <div className="col-md-3">
          <input
            type="text"
            name="customer_id"
            className="form-control"
            placeholder="Customer ID"
            value={filters.customer_id}
            onChange={handleFilterChange}
          />
        </div>
        <div className="col-md-3">
          <input
            type="text"
            name="pan_number"
            className="form-control"
            placeholder="PAN Number"
            value={filters.pan_number}
            onChange={handleFilterChange}
          />
        </div>
        <div className="col-md-3">
          <input
            type="text"
            name="phone_number"
            className="form-control"
            placeholder="Phone Number"
            value={filters.phone_number}
            onChange={handleFilterChange}
          />
        </div>
        <div className="col-md-3">
          <button type="submit" className="btn btn-primary w-100">
            Search
          </button>
        </div>
      </form>

<div className="table-responsive" style={{ overflowX: 'auto', whiteSpace: 'nowrap' }}>
  <table className="table tablestyle table-sm table-bordered table-hover align-middle">
    <thead className="table-dark">
      <tr>
        <th>S No.</th>
        <th>Customer Id</th>
        <th>Borrower Name</th>
        <th>Father Name</th>
        <th>Spouse Name</th>
        <th>Gender</th>
        <th>DOB</th>
        <th>Phone Number</th>
        <th>PAN Number</th>
        <th>Pin Code</th>
        <th>Marital Status</th>
        <th>Occupation</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {customers.map((customer, index) => (
        <tr key={customer.customer_id || index}>
          <td>{index + 1}</td>
          <td>{customer.customer_id || '-'}</td>
          <td>{customer.full_name || '-'}</td>
          <td>{customer.father_name || '-'}</td>
          <td>{customer.spouse_name || '-'}</td>
          <td>{customer.gender || '-'}</td>
          <td>{customer.dob || '-'}</td>
          <td>{customer.phone_number || '-'}</td>
          <td>{customer.pan_number || '-'}</td>
          <td>{customer.pin_code || '-'}</td>
          <td>{customer.marital_status || '-'}</td>
          <td>{occupationLabels[customer.occupation] || '-'}</td>
          <td>
                  <button
                    className="btn btn-sm btn-primary me-1"
                    onClick={handleViewClick}
                  >
                    View
                  </button>
                  <button className="btn btn-sm btn-danger">Update</button>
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
