import { useEffect, useState } from "react";
import {
  Spinner,
  Button,
  Input,
  Form,
  Label,
} from "reactstrap";
import axiosInstance from "../request";
import { URL } from "../api";
import getPrivilegeList from "./PrivilegeList";

const CollectionList = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filterType, setFilterType] = useState("customerId");
  const [filterValue, setFilterValue] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const privilegeList = getPrivilegeList();


  const formatDateForAPI = (dateString) => {
    if (!dateString) return "";
    const [y, m, d] = dateString.split("-");
    return `${d}-${m}-${y}`;
  };

  const formatDateForDisplay = (isoDate) => {
    if (!isoDate) return "-";
    const [year, month, day] = isoDate.split("-");
    return `${day}-${month}-${year}`;
  };

  const fetchCollections = async (filters = {}) => {
    setLoading(true);
    try {
      const params = new URLSearchParams(filters).toString();
      const response = await axiosInstance.get(
        `${URL.COLLECTION_LIST}${params ? `?${params}` : ""}`
      );
      setCollections(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Error fetching collections:", err);
      setCollections([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const filters = {};
    if (filterValue.trim()) filters[filterType] = filterValue.trim();
    if (fromDate) filters.fromDate = formatDateForAPI(fromDate);
    if (toDate) filters.toDate = formatDateForAPI(toDate);
    fetchCollections(filters);
  };

  const currentLabel = {
    customerId: "Customer ID",
    loanId: "Loan ID",
    paymentId: "Payment ID",
    tranId: "Tran ID",
  }[filterType];

  return (
    <div className="container" style={{ fontSize: "14px" }}>
      <h3 className="mb-4">Collection List</h3>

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
              <option value="paymentId">Payment ID</option>
              <option value="tranId">Tran ID</option>
            </Input>
          </div>
          <div className="col-md-3">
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
          <div className="col-md-2 d-flex align-items-end">
            <Button color="primary" type="submit" size="sm">
              Search
            </Button>
          </div>
        </div>
      </Form>

      {/* Loading */}
      {loading ? (
        <div className="d-flex align-items-center mt-3" style={{ gap: 8 }}>
          <Spinner size="sm" /> <span>Loading collections...</span>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>S.No.</th>
                <th>Cust Name</th>
                <th>C.ID</th>
                <th>L.ID</th>
                <th>Pay.ID</th>
                <th>Tran ID</th>
                <th>Collection Date</th>
                <th>Amount (₹)</th>
                <th>Mode</th>
                <th>Extra</th>
                <th>Refund</th>
                {privilegeList.loanDetailsView && (
                <th>Action</th>
                )}
              </tr>
            </thead>
            <tbody>
              {collections.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.full_name || "-"}</td>
                  <td>{item.customer_id || "-"}</td>
                  <td>{item.loan_id || "-"}</td>
                  <td>{item.payment_id || "-"}</td>
                  <td>{item.tran_id || "-"}</td>
                  <td>{formatDateForDisplay(item.tran_date)}</td>
                  <td>₹{item.tran_amount?.toLocaleString() || "0"}</td>
                  <td>{item.tran_type_value || "-"}</td>
                  <td>{item.extra_amount ?? 0}</td>
                  <td>{item.refunded_amount ?? 0}</td>
                  {privilegeList.loanDetailsView && (
                  <td>
                
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() =>
                        (window.location.href = `#/LoanView?loanId=${item.loan_id}`)
                      }
                    >
                      View
                    </button>
                  </td>
                  )}
                </tr>
              ))}

              {collections.length === 0 && (
                <tr>
                  <td colSpan="12" className="text-center text-muted">
                    No collection records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CollectionList;
