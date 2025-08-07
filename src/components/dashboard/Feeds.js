import React from "react";
import {
  Card,
  CardBody,
  CardTitle,
  ListGroup,
  CardSubtitle,
  ListGroupItem,
} from "reactstrap";

const FeedData = [
  {
    name: "Rahul Sharma",
    amount: 12500,
    overdueDate: "2025-08-01",
    dpd: 10,
  },
  {
    name: "Anjali Verma",
    amount: 7800,
    overdueDate: "2025-08-03",
    dpd: 7,
  },
  {
    name: "Amit Singh",
    amount: 23000,
    overdueDate: "2025-07-28",
    dpd: 15,
  },
  {
    name: "Prabhat Singh",
    amount: 3000,
    overdueDate: "2025-07-28",
    dpd: 32,
  },
  {
    name: "Yashoa Singh",
    amount: 300,
    overdueDate: "2025-07-28",
    dpd: 2,
  },
  {
    name: "Puja Singh",
    amount: 8000,
    overdueDate: "2025-07-28",
    dpd: 3,
  },
];

const Feeds = () => {
  return (
    <Card>
      <CardBody>
        <CardTitle tag="h5">Overdue</CardTitle>
        <CardSubtitle className="mb-1 text-muted" tag="h6">
          Overdue Customers
        </CardSubtitle>
        <ListGroup flush className="mt-1">
          {FeedData.map((feed, index) => (
            <ListGroupItem
              key={index}
              className=" border-0 d-flex flex-column"
            >
              <div className="fw-bold mb-1">{feed.name}</div>
              <div className="text-muted small">
                Amt:₹{feed.amount.toLocaleString()} &nbsp;|&nbsp;
                Due: {feed.overdueDate} &nbsp;|&nbsp;
                DPD: {feed.dpd} days
              </div>
            </ListGroupItem>
          ))}
        </ListGroup>
      </CardBody>
    </Card>
  );
};

export default Feeds;
