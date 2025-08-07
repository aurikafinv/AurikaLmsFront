import { Card, CardBody, CardTitle, CardSubtitle, Table } from "reactstrap";
import user1 from "../../assets/images/users/user1.jpg";
import user2 from "../../assets/images/users/user2.jpg";
import user3 from "../../assets/images/users/user3.jpg";
import user4 from "../../assets/images/users/user4.jpg";
import user5 from "../../assets/images/users/user5.jpg";

const customerData = [
  {
    avatar: user1,
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "9876543210",
    status: "pending",
    date: "2025-08-06",
    panNumber: "ABCDE1234F",
  },
  {
    avatar: user2,
    name: "Anjali Verma",
    email: "anjali.verma@gmail.com",
    phone: "8765432109",
    status: "done",
    date: "2025-08-05",
    panNumber: "BCDEA2345G",
  },
  {
    avatar: user3,
    name: "Amit Singh",
    email: "amit.singh@gmail.com",
    phone: "7654321098",
    status: "holt",
    date: "2025-08-04",
    panNumber: "CDEAB3456H",
  },
  {
    avatar: user4,
    name: "Pooja Yadav",
    email: "pooja.yadav@gmail.com",
    phone: "6543210987",
    status: "pending",
    date: "2025-08-03",
    panNumber: "DEABC4567I",
  },
  {
    avatar: user5,
    name: "Rohit Mehra",
    email: "rohit.mehra@gmail.com",
    phone: "5432109876",
    status: "done",
    date: "2025-08-02",
    panNumber: "EFGHI5678J",
  },
];

const CustomerTable = () => {
  return (
    <div>
      <Card>
        <CardBody>
          <CardTitle tag="h5">Customer List</CardTitle>
          <CardSubtitle className="mb-2 text-muted" tag="h6">
            Overview of the Customers
          </CardSubtitle>

          <Table className="no-wrap mt-3 align-middle" responsive borderless>
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Date</th>
                <th>PAN Number</th>
              </tr>
            </thead>
            <tbody>
              {customerData.map((data, index) => (
                <tr key={index} className="border-top">
                  <td>
                    <div className="d-flex align-items-center p-2">
                      <img
                        src={data.avatar}
                        className="rounded-circle"
                        alt="avatar"
                        width="45"
                        height="45"
                      />
                      <div className="ms-3">
                        <h6 className="mb-0">{data.name}</h6>
                        <span className="text-muted">{data.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>{data.phone}</td>
                  <td>
                    {data.status === "pending" ? (
                      <span className="p-2 bg-danger rounded-circle d-inline-block ms-3"></span>
                    ) : data.status === "holt" ? (
                      <span className="p-2 bg-warning rounded-circle d-inline-block ms-3"></span>
                    ) : (
                      <span className="p-2 bg-success rounded-circle d-inline-block ms-3"></span>
                    )}
                  </td>
                  <td>{data.date}</td>
                  <td>{data.panNumber}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </CardBody>
      </Card>
    </div>
  );
};

export default CustomerTable;
