import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  CardTitle,
  Col,
  Button,
} from "reactstrap";
import axiosInstance from "../request";
import { URL } from "../api";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom"; 
import "react-toastify/dist/ReactToastify.css";

const RuleEngine = () => {
  const location = useLocation();

  const [customerId, setCustomerId] = useState("");
  const [loanId, setLoanId] = useState("");
  const [loading, setLoading] = useState(false);
  const [rules, setRules] = useState([]);
  const [reRunning, setReRunning] = useState(false);

  // ✅ Map actionId <-> status
  const actionIdMap = {
    1: "pass",
    2: "hold",
    3: "reject",
  };
  const statusToActionId = {
    pass: 1,
    hold: 2,
    reject: 3,
  };

  // Parse customerId & loanId from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cid = params.get("customerId");
    const lid = params.get("loanId");
    if (cid) setCustomerId(cid);
    if (lid) setLoanId(lid);
  }, [location.search]);

  // Auto-fetch when IDs are available
  useEffect(() => {
    if (customerId && loanId) {
      fetchRuleData();
    }
  }, [customerId, loanId]);

  // Fetch Rule Data
  const fetchRuleData = async () => {
    try {
      setLoading(true);
      const ts = Date.now();
      const response = await axiosInstance.get(
        `${URL.RULE_ENGINE}?customerId=${customerId}&loanId=${loanId}&_=${ts}`
      );
      const data = response.data;

      const normalizedData = Array.isArray(data)
        ? data.map((rule) => ({
            ...rule,
            actionStatus: actionIdMap[rule.actionId] || "reject", // default reject if unknown
          }))
        : [];

      setRules(normalizedData);
    } catch (err) {
      toast.error("Failed to fetch rule engine data");
      console.error("Error fetching rules:", err);
    } finally {
      setLoading(false);
    }
  };

  // Handle dropdown change
  const handleStatusChange = (index, newStatus) => {
    const updatedRules = [...rules];
    updatedRules[index].actionStatus = newStatus;
    updatedRules[index].actionId = statusToActionId[newStatus]; // keep actionId synced
    setRules(updatedRules);
  };

  // Re-run Rules
  const handleReRun = async () => {
    setReRunning(true);
    setLoading(true);
    try {
      const response = await axiosInstance.get(
        `${URL.RERUN_RULE_ENGINE}?customerId=${customerId}&loanId=${loanId}`,
        { headers: { "Cache-Control": "no-cache" } }
      );

      const result = response.data;
      if (result.error) {
        toast.error(result.error || "Failed to re-run rules");
      } else {
        toast.success("Rules re-evaluated successfully");
        const normalizedData = Array.isArray(result)
          ? result.map((rule) => ({
              ...rule,
              actionStatus: actionIdMap[rule.actionId] || "reject",
            }))
          : [];
        setRules(normalizedData);
      }
    } catch (err) {
      toast.error("Error during rule re-evaluation");
      console.error("Re-run error:", err);
    } finally {
      setReRunning(false);
      setLoading(false);
    }
  };

  return (
    <Col xs="12">
      <Card className="mb-4">
        <CardBody>
          <CardTitle tag="h5" className="text-uppercase text-muted mb-3">
            Rule Engine
          </CardTitle>

          {/* Rules Table */}
          {loading ? (
            <p className="text-success font-weight-bold">Loading...</p>
          ) : rules.length === 0 ? (
            <p>No rules found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead className="thead-light">
                  <tr>
                    <th>#</th>
                    <th>ID</th>
                    <th>Policy Name</th>
                    <th>Rule Name</th>
                    <th>Rule Code</th>
                    <th>Comment</th>
                    <th>Status</th>
                    <th>Updated By</th>
                  </tr>
                </thead>
                <tbody>
                  {rules.map((rule, index) => {
                    let bgColor = "#ffffff";
                    if (rule.actionStatus === "reject") {
                      bgColor = "#f8d7da";
                    } else if (rule.actionStatus === "hold") {
                      bgColor = "#fff3cd";
                    } else if (rule.actionStatus === "pass") {
                      bgColor = "#d4edda";
                    }

                    return (
                      <tr key={index} style={{ backgroundColor: bgColor }}>
                        <td>{index + 1}</td>
                        <td>{rule.id}</td>
                        <td>{rule.policyName}</td>
                        <td>{rule.ruleName}</td>
                        <td>{rule.ruleCode}</td>
                        <td>{rule.comment}</td>
                        <td>
                          <select
                            className="form-select"
                            value={rule.actionStatus}
                            onChange={(e) =>
                              handleStatusChange(index, e.target.value)
                            }
                          >
                            <option value="pass">Pass</option>
                            <option value="hold">Hold</option>
                            <option value="reject">Reject</option>
                          </select>
                        </td>
                        <td>{rule.updatedBy}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Re-run Button */}
          {rules.length > 0 && (
            <div className="text-end mt-3">
              <Button color="success" onClick={handleReRun} disabled={reRunning}>
                {reRunning ? "Re-running..." : "Re-run Rules"}
              </Button>
            </div>
          )}
        </CardBody>
      </Card>
    </Col>
  );
};

export default RuleEngine;
