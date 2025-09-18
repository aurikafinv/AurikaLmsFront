import React, { useState, useEffect } from 'react';

const CreditUnderwriting = ({ customerId }) => {
  const [formData, setFormData] = useState({
    income: '',
    employmentType: '',
    loanAmount: '',
    loanPurpose: '',
    creditScore: '',
    remarks: '',
  });

  useEffect(() => {
    const dummyData = {
      income: '45000',
      employmentType: 'Salaried',
      loanAmount: '500000',
      loanPurpose: 'Home Renovation',
      creditScore: '750',
      remarks: 'Good profile',
    };
    setFormData(dummyData);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Updating data:', formData, 'for customer:', customerId);
    alert('Credit Underwriting Data Updated Successfully!');
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          Credit Underwriting - Customer #{customerId}
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <label className="form-label"><strong>Monthly Income</strong></label>
                <input
                  type="number"
                  name="income"
                  className="form-control"
                  value={formData.income}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label"><strong>Employment Type</strong></label>
                <select
                  className="form-select"
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="Salaried">Salaried</option>
                  <option value="Self Employed">Self Employed</option>
                  <option value="Business">Business</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label"><strong>Loan Amount</strong></label>
                <input
                  type="number"
                  name="loanAmount"
                  className="form-control"
                  value={formData.loanAmount}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <label className="form-label"><strong>Loan Purpose</strong></label>
                <input
                  type="text"
                  name="loanPurpose"
                  className="form-control"
                  value={formData.loanPurpose}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label"><strong>Credit Score</strong></label>
                <input
                  type="number"
                  name="creditScore"
                  className="form-control"
                  value={formData.creditScore}
                  onChange={handleChange}
                  min={300}
                  max={900}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label"><strong>Remarks</strong></label>
                <input
                  type="text"
                  name="remarks"
                  className="form-control"
                  value={formData.remarks}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="text-end mt-4">
              <button type="submit" className="btn btn-success px-4">
                Update & Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreditUnderwriting;
