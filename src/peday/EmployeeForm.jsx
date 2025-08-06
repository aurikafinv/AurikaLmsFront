import React, { useState } from 'react';

const EmployeeForm = ({ initialData = {}, onSubmit }) => {
  const [employee, setEmployee] = useState({
    name: '',
    email: '',
    phone: '',
    designation: '',
    address: '',
    gender: '',
    joiningDate: '',
    status: 'Active',
    ...initialData,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(employee);
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white">
        {initialData.id ? 'Edit Employee' : 'Add New Employee'}
      </div>
      <div className="card-body row g-3">
        <div className="col-md-6">
          <label><strong>Name</strong></label>
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-md-6">
          <label><strong>Email</strong></label>
          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-md-6">
          <label><strong>Phone</strong></label>
          <input
            type="text"
            name="phone"
            value={employee.phone}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-md-6">
          <label><strong>Designation</strong></label>
          <input
            type="text"
            name="designation"
            value={employee.designation}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-md-12">
          <label><strong>Address</strong></label>
          <textarea
            name="address"
            value={employee.address}
            onChange={handleChange}
            className="form-control"
            rows="2"
          />
        </div>

        <div className="col-md-6">
          <label><strong>Gender</strong></label>
          <select
            name="gender"
            value={employee.gender}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="col-md-6">
          <label><strong>Joining Date</strong></label>
          <input
            type="date"
            name="joiningDate"
            value={employee.joiningDate}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-md-6">
          <label><strong>Status</strong></label>
          <select
            name="status"
            value={employee.status}
            onChange={handleChange}
            className="form-select"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="col-12 mt-3">
          <button type="submit" className="btn btn-success w-100">
            {initialData.id ? 'Update Employee' : 'Add Employee'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;
