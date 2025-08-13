// import { Col, Row } from "reactstrap";
// import SalesChart from "components/dashboard/SalesChart";
// import Feeds from "components/dashboard/Feeds";
// import ProjectTables from "components/dashboard/ProjectTable";
// import TopCards from "components/dashboard/TopCards";


// const Dashboard = () => {
//   return (
//     <div>
//       {/***Top Cards***/}
//       <Row>
//         <Col sm="6" lg="3">
//           <TopCards
//             bg="bg-light-success text-success"
//             title="Profit"
//             subtitle="Active Customer"
//             earning="2100"
//             icon="bi bi-wallet"
//           />
//         </Col>
//         <Col sm="6" lg="3">
//           <TopCards
//             bg="bg-light-danger text-danger"
//             title="Refunds"
//             subtitle="Disbursed Loan"
//             earning="100"
//             icon="bi bi-coin"
//           />
//         </Col>
//         <Col sm="6" lg="3">
//           <TopCards
//             bg="bg-light-warning text-warning"
//             title="New Project"
//             subtitle="Reject Cusomter"
//             earning="456"
//             icon="bi bi-basket3"
//           />
//         </Col>
//         <Col sm="6" lg="3">
//           <TopCards
//             bg="bg-light-info text-into"
//             title="Sales"
//             subtitle="Today Customer"
//             earning="210"
//             icon="bi bi-bag"
//           />
//         </Col>
//       </Row>
//       {/***Sales & Feed***/}
//       <Row>
//         <Col sm="6" lg="6" xl="7" xxl="8">
//           <SalesChart />
//         </Col>
//         <Col sm="6" lg="6" xl="5" xxl="4">
//           <Feeds />
//         </Col>
//       </Row>
//       {/***Table ***/}
//       <Row>
//         <Col lg="12">
//           <ProjectTables />
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default Dashboard;


import React, { useState, useEffect } from "react";  // <-- Add this import
import { Col, Row } from "reactstrap";
import SalesChart from "components/dashboard/SalesChart";
import Feeds from "components/dashboard/Feeds";
import ProjectTables from "components/dashboard/ProjectTable";
import TopCards from "components/dashboard/TopCards";
import axiosInstance from "./request";  // <-- Adjust path to inside src
import { URL } from "./api";             // <-- Adjust path to inside src

const Dashboard = () => {
  const [counts, setCounts] = useState({
    "Active Customer": 0,
    "Disbursed Loan": 0,
    "Today Customer": 0,
    "Reject Cusomter": 0,
  });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const response = await axiosInstance.get(URL.COUNTS);
        if (response?.data) {
          setCounts(response.data);
        }
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div>
      <Row>
        <Col sm="6" lg="3">
          <TopCards
            bg="bg-light-success text-success"
            title="Profit"
            subtitle="Active Customer"
            earning={counts["Active Customer"]}
            icon="bi bi-wallet"
          />
        </Col>
        <Col sm="6" lg="3">
          <TopCards
            bg="bg-light-danger text-danger"
            title="Refunds"
            subtitle="Disbursed Loan"
            earning={counts["Disbursed Loan"]}
            icon="bi bi-coin"
          />
        </Col>
        <Col sm="6" lg="3">
          <TopCards
            bg="bg-light-warning text-warning"
            title="New Project"
            subtitle="Reject Cusomter"
            earning={counts["Reject Cusomter"]}
            icon="bi bi-basket3"
          />
        </Col>
        <Col sm="6" lg="3">
          <TopCards
            bg="bg-light-info text-info"
            title="Sales"
            subtitle="Today Customer"
            earning={counts["Today Customer"]}
            icon="bi bi-bag"
          />
        </Col>
      </Row>

      <Row>
        <Col sm="6" lg="6" xl="7" xxl="8">
          <SalesChart />
        </Col>
        <Col sm="6" lg="6" xl="5" xxl="4">
          <Feeds />
        </Col>
      </Row>

      <Row>
        <Col lg="12">
          <ProjectTables />
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;

