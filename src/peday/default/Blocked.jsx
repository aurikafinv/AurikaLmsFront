import React, { useState, useEffect, useCallback } from "react";
import {
  Card,
  CardHeader,
  Table,
  Nav,
  NavItem,
  NavLink,
  Button,
  ButtonGroup,
  Input,
  Form,
  FormGroup,
  Label,
  Container,
  Row,
  Col,
} from "reactstrap";
import classnames from "classnames";
import axios from "axiosInstance"; // Make sure your axios instance is configured

const Blocked = () => {
  const [activeTab, setActiveTab] = useState("state");
  const [blockData, setBlockData] = useState([]);
  const [filter, setFilter] = useState("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEntry, setNewEntry] = useState({});

  const toggleTab = (tab) => {
    if (activeTab !== tab) {
      setActiveTab(tab);
      setFilter("all");
      setShowAddForm(false);
      setNewEntry({});
    }
  };

  const API_BASE = "http://localhost:8095/blocked";

  const getApiUrl = useCallback(() => {
    switch (activeTab) {
      case "state":
        return `${API_BASE}/state`;
      case "city":
        return `${API_BASE}/city`;
      default:
        return "";
    }
  }, [activeTab]);

  const getAddUrl = () => {
    if (activeTab === "city") return `${API_BASE}/cityAdd`;
    return "";
  };

  const getUpdateUrl = () => {
    switch (activeTab) {
      case "state":
        return `${API_BASE}/stateUpdate`;
      case "city":
        return `${API_BASE}/cityUpdate`;
      default:
        return "";
    }
  };

  const fetchBlockData = useCallback(async () => {
    try {
      const response = await axios.get(getApiUrl());
      const data = response.data;

      // Only sort for state tab; keep city order from backend
      if (activeTab === "state") {
        data.sort((a, b) => a.stateName.localeCompare(b.stateName));
      }

      setBlockData(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }, [getApiUrl, activeTab]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const updateUrl = getUpdateUrl();
      const item = blockData.find((entry) => entry.id === id);

      let payload = { id };

      if (activeTab === "state") {
        payload = {
          id,
          stateName: item.stateName,
          stateCode: item.stateCode,
          isBlocked: newStatus,
        };
      } else if (activeTab === "city") {
        payload = {
          id,
          district: item.district,
          state: item.state,
          stateCode: item.stateCode,
          cibilStateCode: item.cibilStateCode,
          isBlocked: newStatus,
        };
      }

      await axios.post(`${updateUrl}?id=${id}`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      // Update local state without changing order
      setBlockData((prevData) =>
        prevData.map((entry) =>
          entry.id === id ? { ...entry, isBlocked: newStatus } : entry
        )
      );
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update status.");
    }
  };

  const handleAddNew = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(getAddUrl(), newEntry);
      const addedCity = response.data;

      // Add new city at the top of the table
      setBlockData((prevData) => [addedCity, ...prevData]);

      setShowAddForm(false);
      setNewEntry({});
    } catch (err) {
      console.error("Add failed:", err);
      alert("Failed to add entry.");
    }
  };

  const getFilteredData = () => {
    switch (filter) {
      case "blocked":
        return blockData.filter((item) => item.isBlocked === 1);
      case "unblocked":
        return blockData.filter((item) => item.isBlocked === 0);
      default:
        return blockData;
    }
  };

  useEffect(() => {
    fetchBlockData();
  }, [fetchBlockData, activeTab]);

  return (
    <Container className="mt-5" fluid>
      <Row>
        <Col xl="12">
          <Card className="shadow">
            <CardHeader className="border-0 mx-2">
              <h3>Blocked Areas</h3>
            </CardHeader>

            {/* Tabs */}
            <Nav tabs style={{ paddingLeft: "0.5in" }}>
              {["state", "city"].map((tab) => (
                <NavItem key={tab}>
                  <NavLink
                    className={classnames({ active: activeTab === tab })}
                    onClick={() => toggleTab(tab)}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </NavLink>
                </NavItem>
              ))}
            </Nav>

            {/* Controls: Filter buttons on right for both tabs */}
            <div className="d-flex justify-content-end align-items-center mt-3 gap-2 flex-wrap">
              <ButtonGroup size="sm" className="gap-1">
                <Button
                  color={filter === "all" ? "primary" : "secondary"}
                  onClick={() => setFilter("all")}
                >
                  All
                </Button>
                <Button
                  color={filter === "blocked" ? "primary" : "secondary"}
                  onClick={() => setFilter("blocked")}
                >
                  Blocked
                </Button>
                <Button
                  color={filter === "unblocked" ? "primary" : "secondary"}
                  onClick={() => setFilter("unblocked")}
                >
                  Unblocked
                </Button>
              </ButtonGroup>

              {/* Add New button only for City tab */}
              {activeTab === "city" && (
                <Button
                  size="sm"
                  color="info"
                  onClick={() => {
                    setShowAddForm(!showAddForm);
                    if (!showAddForm) setNewEntry({});
                  }}
                >
                  {showAddForm ? "Cancel" : "Add New"}
                </Button>
              )}
            </div>

            {/* Add Form above table for City tab */}
            {showAddForm && activeTab === "city" && (
              <Form
                onSubmit={handleAddNew}
                className="mt-3 border p-3 rounded bg-light"
              >
                <FormGroup>
                  <Label>District</Label>
                  <Input
                    required
                    value={newEntry.district || ""}
                    onChange={(e) =>
                      setNewEntry({ ...newEntry, district: e.target.value })
                    }
                  />
                </FormGroup>
                <FormGroup>
                  <Label>State</Label>
                  <Input
                    required
                    value={newEntry.state || ""}
                    onChange={(e) =>
                      setNewEntry({ ...newEntry, state: e.target.value })
                    }
                  />
                </FormGroup>
                <FormGroup>
                  <Label>State Code</Label>
                  <Input
                    required
                    type="number"
                    value={newEntry.stateCode || ""}
                    onChange={(e) =>
                      setNewEntry({
                        ...newEntry,
                        stateCode: parseInt(e.target.value) || "",
                      })
                    }
                  />
                </FormGroup>
                <FormGroup>
                  <Label>Status</Label>
                  <Input
                    type="select"
                    value={newEntry.isBlocked ?? 0}
                    onChange={(e) =>
                      setNewEntry({
                        ...newEntry,
                        isBlocked: parseInt(e.target.value),
                      })
                    }
                  >
                    <option value={0}>Active</option>
                    <option value={1}>Blocked</option>
                  </Input>
                </FormGroup>
                <Button color="success" type="submit">
                  Submit
                </Button>
              </Form>
            )}

            {/* Table */}
            <Table bordered responsive className="mt-3">
              <thead>
                <tr>
                  {activeTab === "city" && <th>District</th>}
                  <th>State</th>
                  {activeTab === "state" && <th>State Code</th>}
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {getFilteredData().map((item) => (
                  <tr key={item.id}>
                    {activeTab === "city" && <td>{item.district}</td>}
                    <td>{item.state || item.stateName}</td>
                    {activeTab === "state" && <td>{item.stateCode}</td>}
                    <td>
                      <Input
                        type="select"
                        bsSize="sm"
                        value={item.isBlocked === 1 ? 1 : 0}
                        onChange={(e) =>
                          handleStatusChange(item.id, parseInt(e.target.value))
                        }
                      >
                        <option value={1}>Blocked</option>
                        <option value={0}>Active</option>
                      </Input>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Blocked;
