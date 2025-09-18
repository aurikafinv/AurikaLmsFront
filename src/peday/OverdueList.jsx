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
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import getPrivilegeList from "./PrivilegeList";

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
  const [paymentLink, setPaymentLink] = useState("");
  const [payLoading, setPayLoading] = useState(false);

  const formatDateForAPI = (dateString) => {
    if (!dateString) return "";
    const [y, m, d] = dateString.split("-");
    return `${d}-${m}-${y}`; // dd-MM-yyyy format for API
  };

  const fetchOverdues = async (filters = {}) => {
    setLoading(true);
    try {
      const params = new URLSearchParams(filters).toString();
      const response = await axiosInstance.get(
        `${URL.OVERDUE_LIST}${params ? `?${params}` : ""}`
      );
      setOverdues(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Error fetching overdue list:", err);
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
    if (fromDate) filters.fromDate = formatDateForAPI(fromDate);
    if (toDate) filters.toDate = formatDateForAPI(toDate);
    fetchOverdues(filters);
  };

  const currentLabel = {
    customerId: "Customer ID",
    loanId: "Loan ID",
  }[filterType];


  const openPaymentPopup = (row) => {
    setSelectedRow(row);
    setAmount(row.outstanding_amount || row.emi_amount || ""); // reset
    setPaymentLink("");
    setModalOpen(true);
  };

  const handleGenerateLink = async () => {
    if (!amount) {
      toast.error("Enter amount first!", { position: "top-right" });
      return;
    }
    setPayLoading(true);
    try {
      const res = await axiosInstance.get(URL.PAYMENT_LINK, {
        params: {
          customerId: selectedRow.customer_id,
          loanId: selectedRow.loan_id,
          amount,
        },
      });
      const link =
        res.data.short_url || res.data.payment_link || res.data.link || "";
      setPaymentLink(link);
      toast.success("Payment link generated!", { position: "top-right" });
    } catch (error) {
      console.error("Error generating link:", error);
      toast.error("Failed to generate link", { position: "top-right" });
    } finally {
      setPayLoading(false);
    }
  };


  const handleSendLink = async () => {
    if (!amount) {
      toast.error("Enter amount first!", { position: "top-right" });
      return;
    }
    setPayLoading(true);
    try {
      await axiosInstance.get(URL.PAYMENT_LINK, {
        params: {
          customerId: selectedRow.customer_id,
          loanId: selectedRow.loan_id,
          amount,
        },
      });
      toast.success("Payment link sent to customer!", {
        position: "top-right",
      });
    } catch (error) {
      console.error("Error sending link:", error);
      toast.error("Failed to send link", { position: "top-right" });
    } finally {
      setPayLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(paymentLink);
    toast.info("Copied to clipboard!", { position: "bottom-right" });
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

      {/* Loading */}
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
                <th>Loan ID</th>
                <th>EMI ID</th>
                <th>EMI Date</th>
                <th>EMI Amount (₹)</th>
                <th>Outstanding Amount (₹)</th>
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
                  <td>{item.loan_id || "-"}</td>
                  <td>{item.id || "-"}</td>
                  <td>{item.emi_date || "-"}</td>
                  <td>₹{item.emi_amount?.toLocaleString() || "0"}</td>
                  <td>₹{item.outstanding_amount?.toLocaleString() || "0"}</td>
                  <td>{item.emi_status_value || "-"}</td>
                  {privilegeList.overdewActionColumn && (
                  <td>
                    <Button
                      size="sm"
                      color="info"
                      onClick={() => openPaymentPopup(item)}
                    >
                      Pay
                    </Button>
                  </td>
                  )}
                </tr>
              ))}

              {overdues.length === 0 && (
                <tr>
                  <td colSpan="9" className="text-center text-muted">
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
          Make Payment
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

                <div className="d-flex justify-content-between mt-3">
                  <Button
                    color="info"
                    size="sm"
                    onClick={handleGenerateLink}
                    disabled={payLoading}
                  >
                    {payLoading ? "Processing..." : "Generate Link"}
                  </Button>
                  <Button
                    color="success"
                    size="sm"
                    onClick={handleSendLink}
                    disabled={payLoading}
                  >
                    {payLoading ? "Processing..." : "Send Link"}
                  </Button>
                </div>

                {paymentLink && (
                  <div className="mt-3 p-2 border rounded bg-light">
                    <p className="mb-1">
                      <strong>Generated Link:</strong>
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-break">{paymentLink}</small>
                      <Button
                        color="secondary"
                        size="sm"
                        onClick={handleCopy}
                      >
                        Copy
                      </Button>
                    </div>
                  </div>
                )}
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
