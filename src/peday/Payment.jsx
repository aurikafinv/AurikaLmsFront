import React, { useState } from "react";
import { Card, CardBody, CardHeader, Button, Form, FormGroup, Label, Input } from "reactstrap";

const Payment = () => {
  const [paymentData, setPaymentData] = useState({
    customerId: "",
    loanId: "",
    amount: "",
    paymentType: "1", // default Normal Payment
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPaymentData({ ...paymentData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Payment Submitted:", paymentData);

    // TODO: Replace console.log with API call
    // fetch("/api/payment", { method: "POST", body: JSON.stringify(paymentData), ... })
  };

  return (
    <Card className="shadow rounded-3">
      <CardHeader className="bg-primary text-white">
        <h5 className="mb-0">Payment Module</h5>
      </CardHeader>
      <CardBody>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label for="customerId">Customer ID</Label>
            <Input
              type="text"
              id="customerId"
              name="customerId"
              value={paymentData.customerId}
              onChange={handleChange}
              placeholder="Enter Customer ID"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label for="loanId">Loan ID</Label>
            <Input
              type="text"
              id="loanId"
              name="loanId"
              value={paymentData.loanId}
              onChange={handleChange}
              placeholder="Enter Loan ID"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label for="amount">Payment Amount</Label>
            <Input
              type="number"
              id="amount"
              name="amount"
              value={paymentData.amount}
              onChange={handleChange}
              placeholder="Enter Amount"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label for="paymentType">Payment Type</Label>
            <Input
              type="select"
              id="paymentType"
              name="paymentType"
              value={paymentData.paymentType}
              onChange={handleChange}
            >
              <option value="1">Normal Payment</option>
              <option value="2">Foreclosure</option>
            </Input>
          </FormGroup>

          <div className="d-flex justify-content-end gap-2">
            <Button color="secondary" type="reset" onClick={() => setPaymentData({ customerId: "", loanId: "", amount: "", paymentType: "1" })}>
              Reset
            </Button>
            <Button color="primary" type="submit">
              Submit Payment
            </Button>
          </div>
        </Form>
      </CardBody>
    </Card>
  );
};

export default Payment;
