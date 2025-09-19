import React, { useEffect, useState } from "react";
import axiosInstance from "../request";
import { URL } from "../api";
import { toast } from "react-toastify";

const BreRulesList = () => {
  const [breRules, setBreRules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState(null);
  const [editedCriteria, setEditedCriteria] = useState("");

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(URL.BRE_RULES);
      setBreRules(response.data || []);
    } catch (err) {
      console.error("Error fetching BRE rules:", err);
      toast.error("Failed to fetch BRE rules");
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (rule) => {
    try {
      const updatedActive = rule.isActive === 1 ? 0 : 1;

      await axiosInstance.post(`${URL.UPDATE_POLICY}?id=${rule.id}`, {
        isActive: updatedActive,
      });

      setBreRules((prevRules) =>
        prevRules.map((r) =>
          r.id === rule.id ? { ...r, isActive: updatedActive } : r
        )
      );

      toast.success(
        `Rule "${rule.policyName}" is now ${
          updatedActive === 1 ? "Active ✅" : "Inactive ❌"
        }`
      );
    } catch (err) {
      console.error("Error updating active status:", err);
      toast.error("Failed to update rule status");
    }
  };

  const handleCriteriaClick = (rule) => {
    // 🔒 Prevent editing if criteria is null or empty
    if (!rule.criteria) return;

    setEditingRuleId(rule.id);
    setEditedCriteria(rule.criteria || "");
  };

  const saveCriteria = async (rule) => {
    try {
      await axiosInstance.post(`${URL.UPDATE_POLICY}?id=${rule.id}`, {
        criteria: editedCriteria,
      });

      setBreRules((prevRules) =>
        prevRules.map((r) =>
          r.id === rule.id ? { ...r, criteria: editedCriteria } : r
        )
      );

      toast.success("Criteria updated successfully ✅");
      setEditingRuleId(null);
      setEditedCriteria("");
    } catch (err) {
      console.error("Error updating criteria:", err);
      toast.error("Failed to update criteria");
    }
  };

  return (
    <div className="container mt-4">
      <h4 className="mb-3">BRE Rules</h4>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="thead-light">
              <tr>
                <th>Sequence</th>
                <th>Policy Name</th>
                <th>Rule Name</th>
                <th>Criteria</th>
                <th>Active</th>
              </tr>
            </thead>
            <tbody>
              {breRules.map((rule) => (
                <tr key={rule.id}>
                  <td>{rule.sequence}</td>
                  <td>{rule.policyName}</td>
                  <td>{rule.ruleName}</td>
                  <td
                    style={{
                      cursor: rule.criteria ? "pointer" : "not-allowed",
                      color: !rule.criteria ? "#888" : "inherit",
                    }}
                    onClick={() =>
                      editingRuleId !== rule.id && handleCriteriaClick(rule)
                    }
                  >
                    {editingRuleId === rule.id ? (
                      <div className="d-flex">
                        <input
                          type="text"
                          className="form-control form-control-sm me-2"
                          value={editedCriteria}
                          onChange={(e) => setEditedCriteria(e.target.value)}
                        />
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => saveCriteria(rule)}
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      rule.criteria || <span className="text-muted">N/A</span>
                    )}
                  </td>
                  <td
                    className="text-center"
                    style={{ cursor: "pointer" }}
                    onClick={() => toggleActive(rule)}
                  >
                    {rule.isActive === 1 ? "✔️" : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BreRulesList;
