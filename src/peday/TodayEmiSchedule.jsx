import React, { useEffect, useState } from 'react';
import axiosInstance from '../request';
import { URL } from "../api";

const TodayEmiSchedule = () => {
  const [emis, setEmis] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [filterValue, setFilterValue] = useState('');

  const fetchEmis = async () => {
    try {
      const params = {};

      // Map filterType to query param keys
      if (filterType && filterValue) {
        if (filterType === 'customer_id') {
          params.customerId = filterValue;
        } else if (filterType === 'loan_id') {
          params.loanId = filterValue;
        } else if (filterType === 'emi_id') {
          params.emiId = filterValue;
        }
      }

      const res = await axiosInstance.get(URL.GET_TODAY_EMI, { params });
      setEmis(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Failed to fetch EMI schedules:", error);
      setEmis([]);
    }
  };

  useEffect(() => {
    fetchEmis();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      fetchEmis();
    }
  };

  return (
    <div className="container">
      <h3 className="mb-4">Today's EMI Schedule</h3>

      {/* Filter Section */}
      <div className="card mb-4 p-3">
        <div className="row gx-2 gy-2 align-items-end">

          {/* Filter Type Selector */}
          <div className="col-auto">
            <label className="form-label">Filter Type</label>
            <select
              className="form-select form-select-sm"
              value={filterType}
              onChange={e => {
                setFilterType(e.target.value);
                setFilterValue('');
              }}
            >
              <option value="">Select</option>
              <option value="customer_id">Customer ID</option>
              <option value="loan_id">Loan ID</option>
              <option value="emi_id">EMI ID</option>
            </select>
          </div>

          {/* Filter Value Input */}
          {filterType && (
            <div className="col-auto">
              <label className="form-label">
                {filterType === 'customer_id' ? 'Customer ID' : 
                 filterType === 'loan_id' ? 'Loan ID' : 'EMI ID'}
              </label>
              <input
                type="number"
                className="form-control form-control-sm"
                value={filterValue}
                onChange={e => setFilterValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
          )}

          <div className="col-auto">
            <button className="btn btn-sm btn-primary mt-1" onClick={fetchEmis}>
              Search
            </button>
          </div>
        </div>
      </div>

      {/* EMI Table */}
      <div className="table-responsive" style={{ overflowX: 'auto', whiteSpace: 'nowrap' }}>
        <table className="table tablestyle table-sm table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>S No.</th>
              <th>EMI ID</th>
              <th>Customer ID</th>
              <th>Customer Name</th>
              <th>Loan ID</th>
              <th>DPD</th>
              
              <th>EMI Date</th>
              <th>EMI Number</th>
              <th>EMI Status</th>
              
              <th>Outstanding Amount</th>
              <th>Outstanding Interest</th>
              <th>Outstanding Principal</th>
             
              
              
            </tr>
          </thead>
          <tbody>
            {emis.length > 0 ? (
              emis.map((emi, index) => (
                <tr key={emi.emi_id || index}>
                  <td>{index + 1}</td>
                  <td>{emi.emi_id || '-'}</td>
                  <td>{emi.customer_id || '-'}</td>
                  <td>{emi.customer_name || '-'}</td>
                  <td>{emi.loan_id || '-'}</td>
                  <td>{emi.dpd || '-'}</td>
                  <td>{emi.emi_date ? new Date(emi.emi_date).toLocaleDateString() : '-'}</td>
                  <td>{emi.emi_number || '-'}</td>
                  <td>{emi.emi_status_value || emi.emi_status || '-'}</td>
                  <td>{emi.outstanding_amount || '-'}</td>
                  <td>{emi.outstanding_interest || '-'}</td>
                  <td>{emi.outstanding_principal || '-'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="17" className="text-center text-muted">
                  No EMI schedules found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TodayEmiSchedule;

