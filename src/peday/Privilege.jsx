import React, { useState } from 'react';
import { Card, CardBody, CardHeader, FormGroup, Label, Input, Button, Table } from 'reactstrap';

const modules = [
  'Customer Management',
  'Loan Processing',
  'Disbursement',
  'Reports',
  'Users & Roles',
];

const defaultPrivileges = {
  view: false,
  add: false,
  edit: false,
  delete: false,
  approve: false,
  reject: false,
};

const Privilege = () => {
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [privileges, setPrivileges] = useState({});

  const handlePrivilegeChange = (module, action) => {
    setPrivileges((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [action]: !prev[module]?.[action],
      },
    }));
  };

  const handleSave = () => {
    if (!selectedEmployee) {
      alert("Please select an employee.");
      return;
    }
    console.log("Saved Privileges:", {
      employee: selectedEmployee,
      privileges,
    });
    alert("Privileges saved successfully!");
  };

  return (
    <Card>
      <CardHeader>
        <h4>Assign Privileges</h4>
      </CardHeader>
      <CardBody>
        <FormGroup>
          <Label for="employeeSelect">Select Employee</Label>
          <Input
            type="select"
            id="employeeSelect"
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
          >
            <option value="">-- Select Employee --</option>
            <option value="emp1">Ravi Sharma</option>
            <option value="emp2">Priya Singh</option>
            <option value="emp3">Amit Kumar</option>
          </Input>
        </FormGroup>

        <Table responsive bordered className="mt-4">
          <thead className="thead-dark">
            <tr>
              <th>Module</th>
              <th>View</th>
              <th>Add</th>
              <th>Edit</th>
              <th>Delete</th>
              <th>Approve</th>
              <th>Reject</th>
            </tr>
          </thead>
          <tbody>
            {modules.map((mod) => (
              <tr key={mod}>
                <td>{mod}</td>
                {Object.keys(defaultPrivileges).map((action) => (
                  <td key={action} className="text-center">
                    <Input
                      type="checkbox"
                      checked={privileges[mod]?.[action] || false}
                      onChange={() => handlePrivilegeChange(mod, action)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>

        <div className="text-end mt-3">
          <Button color="primary" onClick={handleSave}>
            Save Privileges
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default Privilege;
