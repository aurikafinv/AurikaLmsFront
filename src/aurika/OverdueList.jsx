import { useEffect, useState } from "react";
import {
  Spinner,
  Button,
  Input,
  Form,
  Label,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";
import axiosInstance from "../request";
import { URL } from "../api";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import getPrivilegeList from "./PrivilegeList";
import PaymentLink from "./PaymentLink";
import { apiDate, fmtDate, inr, rowsOf } from "./format";
import { serverMessage } from "../serverMessage";

const OverdueList = () => {
  const [overdues, setOverdues] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filterType, setFilterType] = useState("customerId");
  const [filterValue, setFilterValue] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const privilegeList = getPrivilegeList();

  // Popup states
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState('');

  const fetchOverdues = async (filters = {}) => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams(filters).toString();
      const response = await axiosInstance.get(
        `${URL.OVERDUE_LIST}${params ? `?${params}` : ""}`
      );
      setOverdues(rowsOf(response));
    } catch (err) {
      setError(serverMessage(err, "The overdue list could not be read. Please try again."));
      setOverdues([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverdues();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const filters = {};
    if (filterValue.trim()) filters[filterType] = filterValue.trim();
    if (fromDate) filters.fromDate = apiDate(fromDate);
    if (toDate) filters.toDate = apiDate(toDate, true);
    fetchOverdues(filters);
  };

  const currentLabel = {
    customerId: "Customer ID",
    loanId: "Loan ID",
  }[filterType];


  const openPaymentPopup = (row) => {
    setSelectedRow(row);
    setAmount(row.outstanding_amount || row.emi_amount || "");
    setModalOpen(true);
  };

  return (
    <div className="container" style={{ fontSize: "14px" }}>
      <h3 className="mb-4">Overdue List</h3>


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

      {error && <div className="alert alert-danger py-2">{error}</div>}
      {loading ? (
        <div className="d-flex align-items-center mt-3" style={{ gap: 8 }}>
          <Spinner size="sm" /> <span>Loading overdue list...</span>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>S.No.</th>
                <th>Customer ID</th>
                <th>Customer Name</th>
                <th>Loan ID</th>
                <th>EMI ID</th>
                <th>EMI Date</th>
                <th>EMI Amount (₹)</th>
                <th>Outstanding Amount (₹)</th>
                <th>Days Late</th>
                <th>Status</th>
                {privilegeList.overdewActionColumn && (
                <th>Action</th>
                )}
              </tr>
            </thead>
            <tbody>
              {overdues.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.customer_id || "-"}</td>
                  <td>{item.customer_name || "-"}</td>
                  <td>{item.loan_id || "-"}</td>
                  <td>{item.id || "-"}</td>
                  <td>{fmtDate(item.emi_date)}</td>
                  <td>{inr(item.emi_amount)}</td>
                  <td>{inr(item.outstanding_amount)}</td>
                  <td>{item.dpd ?? "-"}</td>
                  <td>{item.emi_status_value || "-"}</td>
                  {privilegeList.overdewActionColumn && (
                  <td>
                    <Button
                      size="sm"
                      color="info"
                      onClick={() => openPaymentPopup(item)}
                    >
                      Payment link
                    </Button>
                  </td>
                  )}
                </tr>
              ))}

              {overdues.length === 0 && (
                <tr>
                  <td colSpan="11" className="text-center text-muted">
                    No overdue records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Popup Modal */}
      <Modal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} size="sm">
        <ModalHeader toggle={() => setModalOpen(!modalOpen)}>
          Payment link
        </ModalHeader>
        <ModalBody>
          {selectedRow && (
            <>
              <p>
                <strong>Customer ID:</strong> {selectedRow.customer_id}
              </p>
              <p>
                <strong>Loan ID:</strong> {selectedRow.loan_id}
              </p>
              <Form>
                <Label className="fw-bold">Amount</Label>
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter Amount"
                  bsSize="sm"
                />

                <div className="mt-3">
                  <PaymentLink customerId={selectedRow.customer_id} loanId={selectedRow.loan_id} amount={amount} />
                </div>
              </Form>
            </>
          )}
        </ModalBody>
      </Modal>

      <ToastContainer />
    </div>
  );
};

export default OverdueList;
