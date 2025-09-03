import React, { useEffect, useState } from "react";
import { Table, Spinner, Alert, Container } from "reactstrap";
import axiosInstance from "../request";
import { URL } from "../api";

const PayoutRequest = () => {
  const [disbursals, setDisbursals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔹 Fetch API
  const fetchCompletedDisbursals = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.get(URL.SUCCESS_FUND);
      setDisbursals(response.data || []);
    } catch (err) {
      setError("Failed to load disbursals. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompletedDisbursals();
  }, []);

  // 🔹 Format date as YYYY-MM-DD HH:mm:ss
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    if (isNaN(date)) return dateString; // fallback if not valid

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  return (
    <Container fluid>
      <h3 className="mb-4">Payout Requests</h3>

      {loading && (
        <div className="text-center">
          <Spinner color="primary" /> Loading...
        </div>
      )}

      {error && (
        <Alert color="danger" className="text-center">
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <div style={{ overflowX: "auto" }}>
<Table bordered hover responsive className="align-middle">
  <thead className="table-dark">
    <tr>
      <th style={{ whiteSpace: "nowrap" }}>S.No.</th>
      <th style={{ whiteSpace: "nowrap" }}>Disbursal ID</th>
      <th style={{ whiteSpace: "nowrap" }}>Cid</th>
      <th style={{ whiteSpace: "nowrap" }}>Lid</th>
      <th style={{ whiteSpace: "nowrap" }}>Approved Amt</th>
      <th style={{ whiteSpace: "nowrap" }}>Disbursal Amt</th>
      <th style={{ whiteSpace: "nowrap" }}>Fund Account ID</th>
      <th style={{ whiteSpace: "nowrap" }}>Payout ID</th>
      <th style={{ whiteSpace: "nowrap" }}>Disbursal UTR</th>
      <th style={{ whiteSpace: "nowrap" }}>Checker Name</th>
      <th style={{ whiteSpace: "nowrap" }}>Checker Date</th>
      <th style={{ whiteSpace: "nowrap" }}>Disbursal Date</th>
      <th style={{ whiteSpace: "nowrap" }}>Create Date</th>
      <th style={{ whiteSpace: "nowrap" }}>Update Date</th>
      <th style={{ whiteSpace: "nowrap" }}>Payout Reason</th>
      <th style={{ whiteSpace: "nowrap" }}>Description</th>
    </tr>
  </thead>
  <tbody>
    {disbursals.length > 0 ? (
      disbursals.map((d, index) => (
        <tr key={d.id}>
          <td>{index + 1}</td> {/* ✅ Serial Number */}
          <td>{d.id}</td>
          <td>{d.customerId}</td>
          <td>{d.loanId}</td>
          <td>{d.approvedAmt}</td>
          <td>{d.disbursalAmt}</td>
          <td>{d.fundAccountId}</td>
          <td>{d.payoutId}</td>
          <td>{d.disbursalUtr}</td>
          <td>{d.checkerName || "-"}</td>
          <td style={{ whiteSpace: "nowrap" }}>{formatDate(d.checkerDate)}</td>
          <td style={{ whiteSpace: "nowrap" }}>{formatDate(d.disbursalDate)}</td>
          <td style={{ whiteSpace: "nowrap" }}>{formatDate(d.createDate)}</td>
          <td style={{ whiteSpace: "nowrap" }}>{formatDate(d.updateDate)}</td>
          <td>{d.failedReason || "-"}</td>
          <td>{d.description || "-"}</td>
        </tr>
      ))
    ) : (
      <tr>
        <td colSpan="16" className="text-center">No Requests found.</td>
      </tr>
    )}
  </tbody>
</Table>

        </div>
      )}
    </Container>
  );
};

export default PayoutRequest;
