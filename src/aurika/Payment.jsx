import React, { useState } from "react";
import { Button, Card, CardBody, CardHeader, Col, Form, Input, Label, Row } from "reactstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosInstance from "../request";
import { URL } from "../api";
import { refusalIn, serverMessage } from "../serverMessage";
import { cashReference, clearCashReference } from "./cashRef";
import { apiDate, inr } from "./format";
import PaymentLink from "./PaymentLink";

const today = () => apiDate(new Date()).slice(0, 10);
const emptyPayment = () => ({
  customerId: "", loanId: "", paymentType: "Cash", paymentAmount: "", service: "", tranId: "", utr: "", tranDate: today(), comment: "",
});

const Field = ({ id, label, md = 6, ...input }) => (
  <Col md={md} className="mb-3">
    <Label for={id}>{label}</Label>
    <Input id={id} {...input} />
  </Col>
);

const Payment = () => {
  const [linkFor, setLinkFor] = useState({ customerId: "", loanId: "", amount: "" });
  const [pay, setPay] = useState(emptyPayment);
  const [saving, setSaving] = useState(false);

  const setLink = (e) => setLinkFor({ ...linkFor, [e.target.name]: e.target.value.trim() });
  const set = (e) => setPay({ ...pay, [e.target.name]: e.target.value });
  const cash = pay.paymentType === "Cash";

  const submit = async (e) => {
    e.preventDefault();
    if (saving) return;
    const customerId = Number(pay.customerId), loanId = Number(pay.loanId), amount = Number(pay.paymentAmount);
    if (!(customerId > 0) || !(loanId > 0)) { toast.error("Enter the customer ID and the loan ID as numbers."); return; }
    if (!(amount > 0)) { toast.error("Enter an amount greater than zero."); return; }
    if (!window.confirm(`Record ${inr(amount)} (${pay.paymentType}) on loan ${loanId} of customer ${customerId}?`)) return;

    // Cash has no reference of its own. The one made here is kept until the server answers, so a retry
    // after a lost connection is refused as a duplicate and not booked twice.
    const ref = cash ? cashReference(customerId, loanId, amount) : { tranId: pay.tranId.trim(), utr: pay.utr.trim() || null };
    if (cash && Number(ref.amount) !== amount) {
      toast.error(`An earlier cash entry of ${inr(ref.amount)} on this loan got no answer. Check the Collection list, then enter that amount again to finish it.`, { autoClose: false });
      return;
    }

    setSaving(true);
    try {
      let data;
      try {
        ({ data } = await axiosInstance.post(URL.PAYMENTS, {
          paymentType: pay.paymentType, paymentAmount: amount, customerId, loanId,
          service: cash ? "Manual" : pay.service, flag: 1, tranId: ref.tranId, utr: ref.utr, tranDate: pay.tranDate,
        }));
      } catch (error) {
        if (error.response?.status === 400 && cash) clearCashReference(customerId, loanId); // refused, so not booked
        toast.error(serverMessage(error, "No answer from the server. Check the Collection list before trying again."), { autoClose: false });
        return;
      }
      if (cash) clearCashReference(customerId, loanId);
      const refused = refusalIn(data) || (/already exists/i.test(data?.message || "") ? data.message : "");
      if (refused) {
        toast.error(cash ? "This cash entry was already recorded by the earlier attempt. Nothing was added now." : `Not recorded: ${refused}`, { autoClose: false });
        return;
      }
      toast.success(data?.message || "Payment recorded");

      if (pay.comment.trim()) {
        try {
          const res = await axiosInstance.post(URL.COMMENT_ADD, {
            customer_id: customerId, loan_id: loanId, comment: pay.comment.trim(), comment_by: Number(localStorage.getItem("userId")), bypass_flag: 1,
          });
          if (refusalIn(res.data)) throw new Error(refusalIn(res.data));
        } catch (error) {
          toast.warn("The payment is recorded, but the comment could not be saved.", { autoClose: false });
        }
      }
      setPay(emptyPayment());
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="page-title mb-3">Payments</h1>
      <Card className="mb-3">
        <CardHeader>Payment link</CardHeader>
        <CardBody>
          <Row>
            <Field md={4} id="linkCustomer" label="Customer ID" type="number" name="customerId" value={linkFor.customerId} onChange={setLink} />
            <Field md={4} id="linkLoan" label="Loan ID" type="number" name="loanId" value={linkFor.loanId} onChange={setLink} />
            <Field md={4} id="linkAmount" label="Amount (₹)" type="number" min="1" step="any" name="amount" value={linkFor.amount} onChange={setLink} />
          </Row>
          <PaymentLink {...linkFor} />
        </CardBody>
      </Card>

      <Card>
        <CardHeader>Record a payment received</CardHeader>
        <CardBody>
          <Form onSubmit={submit}>
            <Row>
              <Field id="payCustomer" label="Customer ID" type="number" name="customerId" value={pay.customerId} onChange={set} required />
              <Field id="payLoan" label="Loan ID" type="number" name="loanId" value={pay.loanId} onChange={set} required />
              <Col md={6} className="mb-3">
                <Label for="payType">Payment type</Label>
                <Input type="select" id="payType" name="paymentType" value={pay.paymentType} onChange={set}>
                  {["Cash", "QR Scanner", "Debit Card", "Credit Card", "Link"].map((t) => <option key={t}>{t}</option>)}
                </Input>
              </Col>
              <Field id="payAmount" label="Amount (₹)" type="number" min="0.01" step="any" name="paymentAmount" value={pay.paymentAmount} onChange={set} required />
              <Field id="payDate" label="Transaction date" type="date" max={today()} name="tranDate" value={pay.tranDate} onChange={set} required />
              {!cash && (
                <>
                  <Field id="payService" label="Service" name="service" placeholder="GPay, PhonePe…" value={pay.service} onChange={set} required />
                  <Field id="payTran" label="Transaction ID" name="tranId" value={pay.tranId} onChange={set} required />
                  <Field id="payUtr" label="UTR (if available)" name="utr" value={pay.utr} onChange={set} />
                </>
              )}
              <Field md={12} id="payComment" label="Comment" type="textarea" name="comment" value={pay.comment} onChange={set} required />
            </Row>
            <Button color="primary" type="submit" disabled={saving}>{saving ? "Saving…" : "Record payment"}</Button>
          </Form>
        </CardBody>
      </Card>
      <ToastContainer />
    </div>
  );
};

export default Payment;
