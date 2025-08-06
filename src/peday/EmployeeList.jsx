import React, { useEffect, useState } from 'react';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    // Dummy data (replace later with API call)
    const dummyData = [
      {
        id: 1,
        name: 'Rajesh Sharma',
        email: 'rajesh@example.com',
        role: 'Manager',
        status: 'Active',
      },
      {
        id: 2,
        name: 'Priya Mehta',
        email: 'priya@example.com',
        role: 'Sales Executive',
        status: 'Inactive',
      },
      {
        id: 3,
        name: 'Amit Verma',
        email: 'amit@example.com',
        role: 'Support Staff',
        status: 'Active',
      },
    ];
    setEmployees(dummyData);
  }, []);

  const handleEdit = (empId) => {
    window.location.href = `#/EmployeeForm?EmpId=${empId}`;
  };

  return (
    <div className="container">
      <h3 className="mb-4">Employee List</h3>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-primary">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length > 0 ? (
              employees.map((emp, index) => (
                <tr key={emp.id}>
                  <td>{index + 1}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.role}</td>
                  <td>
                    <span
                      className={`badge rounded-pill ${
                        emp.status === 'Active' ? 'bg-success' : 'bg-danger'
                      }`}
                    >
                      {emp.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(emp.id)}
                    >
                      Edit
                    </button>
                    <button className="btn btn-sm btn-danger">Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No employee records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;
