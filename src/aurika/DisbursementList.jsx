import React, { useEffect, useState } from "react";
import {
  Spinner,
  Button,
  Input,
  Form,
  Label,
} from "reactstrap";
import axiosInstance from '../request';
import { URL } from '../api'; 
import getPrivilegeList from "./PrivilegeList";
import Pager from "./Pager";
import { apiDate, fmtDate, inr } from "./format";
import { serverMessage } from "../serverMessage";

const DisbursementList = () => {
  const [disbursements, setDisbursements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Filters
  const [filterType, setFilterType] = useState("customerId");
  const [filterValue, setFilterValue] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Status filter
  const [statusList, setStatusList] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const privilegeList = getPrivilegeList();

  // Fetch disbursements
  const fetchDisbursements = async (filters = {}) => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams(filters).toString();
      const url = params ? `${URL.DISBURSAL_LIST}?${params}` : URL.DISBURSAL_LIST;

      const response = await axiosInstance.get(url);
      setDisbursements(Array.isArray(response.data) ? response.data : []);
      setCurrentPage(1);
    } catch (error) {
      setError(serverMessage(error, 'The disbursements could not be read. Please try again.'));
      setDisbursements([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch status list
  useEffect(() => {
  const fetchStatusList = async () => {
    try {
      const response = await axiosInstance.get(URL.DISBURSAL_STATUS);
      setStatusList(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error fetching status list", error);
      setStatusList([]);
    }
  };

  fetchStatusList();
}, []);


  // Handle search/filter
  const handleSearch = (e) => {
    e.preventDefault();
    fetchFilteredDisbursements();
  };

  // Fetch with all filters
  const fetchFilteredDisbursements = () => {
    const filters = {};
    if (filterValue.trim()) filters[filterType] = filterValue.trim();
    if (fromDate) filters.fromDate = apiDate(fromDate);
    if (toDate) filters.toDate = apiDate(toDate, true);
    if (selectedStatus) filters.status = selectedStatus; // send status param

    fetchDisbursements(filters);
  };

  // Auto filter on status change
  useEffect(() => {
    fetchFilteredDisbursements();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedStatus]);

  const currentLabel = {
    customerId: "Customer ID",
    loanId: "Loan ID",
  }[filterType];

  // Pagination logic
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentData = disbursements.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(disbursements.length / rowsPerPage);

  return (
    <div className="container" style={{ fontSize: "14px" }}>
      <h3 className="mb-4">Disbursement List</h3>

      {/* Filter Form */}
      <Form onSubmit={handleSearch} className="mb-3">
        <div className="row g-3">
          <div className="col-md-2">
            <Label className="form-label fw-bold">Filter Type</Label>
            <Input
              type="select"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              bsSize="sm"
            >
              <option value="customerId">Customer ID</option>
              <option value="loanId">Loan ID</option>
            </Input>
          </div>

          <div className="col-md-2">
            <Label className="form-label fw-bold">{currentLabel}</Label>
            <Input
              type="text"
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              placeholder={`Enter ${currentLabel}`}
              bsSize="sm"
            />
          </div>

          <div className="col-md-2">
            <Label className="form-label fw-bold">From Date</Label>
            <Input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              bsSize="sm"
            />
          </div>

          <div className="col-md-2">
            <Label className="form-label fw-bold">To Date</Label>
            <Input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              bsSize="sm"
            />
          </div>

          <div className="col-md-2">
            <Label className="form-label fw-bold">Status</Label>
            <Input
              type="select"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              bsSize="sm"
            >
              <option value="">All</option>
              {statusList.map((status, index) => (
                <option key={index} value={status}>
                  {status}
                </option>
              ))}
            </Input>
          </div>

          <div className="col-md-2 d-flex align-items-end">
            <Button color="primary" type="submit" size="sm">
              Search
            </Button>
          </div>
        </div>
      </Form>

      {error && <div className="alert alert-danger py-2">{error}</div>}
      {loading ? (
        <div className="d-flex align-items-center mt-3" style={{ gap: 8 }}>
          <Spinner size="sm" /> <span>Loading disbursement list...</span>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>S.No.</th>
                <th>Loan ID</th>
                <th>Customer ID</th>
                <th>Approved Amount</th>
                <th>Disbursal Amount</th>
                <th>Status</th>
                <th>Create Date</th>
                <th>Update Date</th>
                {privilegeList.disbursementDetailsView && <th>Action</th>}
              </tr>
            </thead>

            <tbody>
              {currentData.length > 0 ? (
                currentData.map((item, index) => (
                  <tr key={index}>
                    <td>{indexOfFirst + index + 1}</td>
                    <td>{item.loan_id}</td>
                    <td>{item.customer_id}</td>
                    <td>{inr(item.approved_amt)}</td>
                    <td>{inr(item.disbursal_amt)}</td>
                    <td>
                      <span
                        className={`badge rounded-pill ${
                          item.disbursal_status === "Approved"
                            ? "bg-success"
                            : item.disbursal_status === "Pending"
                            ? "bg-warning text-dark"
                            : "bg-secondary"
                        }`}
                      >
                        {item.disbursal_status}
                      </span>
                    </td>
                    <td>{fmtDate(item.create_date)}</td>
                    <td>{fmtDate(item.update_date)}</td>
                    {privilegeList.disbursementDetailsView && (
                      <td>
                        <button
                          className="btn btn-sm btn-primary me-2"
                          onClick={() =>
                            (window.location.href = `#/DisbursementView?loanId=${item.loan_id}&customerId=${item.customer_id}`)
                          }
                        >
                          View
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="text-center text-muted">
                    No disbursement records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <Pager page={currentPage} pages={totalPages} onPage={setCurrentPage} />
        </div>
      )}
    </div>
  );
};

export default DisbursementList;
