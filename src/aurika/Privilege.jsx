import { useState, useEffect, useRef } from "react";
import {
  Button,
  Card,
  CardBody,
  Collapse,
  Row,
  Col,
  FormGroup,
  Form,
  Input,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label
} from "reactstrap";
import { URL } from '../api';
import axiosInstance from '../request';

import SetAssignModal from "./setAssignModal";
import { refusalIn, serverMessage } from "../serverMessage";
import { rowsOf } from "./format";

const Privilege = () => {
const [selectedUserId, setSelectedUserId] = useState('');
const [userList, setUserList] = useState([]);
const [privilegesList, setPrivilegesList] = useState([]);
const [collapseState, setCollapseState] = useState({});
const [modalOpen, setModalOpen] = useState(false);
const [newPrivilege, setNewPrivilege] = useState({ title: "", subtitle: "", privilege: "", titleid: "" });
const [isAddingTitle, setIsAddingTitle] = useState(false);
const [allPrivilegesList, setAllPrivilegesList] = useState([]);
const [assignModalOpen, setAssignModalOpen] = useState(false);
const [selectedUserA, setSelectedUserA] = useState('');
const [selectedUserB, setSelectedUserB] = useState('');
const [userSearch, setUserSearch] = useState('');
const [permSearch, setPermSearch] = useState('');
const [saving, setSaving] = useState(false);
const [saveError, setSaveError] = useState('');
const [loadError, setLoadError] = useState('');
const shownUser = useRef(''); // the user now on screen: a late answer for another one is dropped

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userResponse, privilegeResponse] = await Promise.all([
          axiosInstance.get(URL.GET_USER_LIST),
          axiosInstance.get(URL.GET_PRIVILEGE_LIST),
        ]);

        const users = rowsOf(userResponse);
        const privileges = rowsOf(privilegeResponse);

        const groupedPrivileges = privileges.reduce((acc, item) => {
          const key = item.title_id;
          if (!acc[key]) acc[key] = { title_id: key, title: item.title?.trim() || "", privileges: [] };
          acc[key].privileges.push(item);
          return acc;
        }, {});

        setUserList(users);
        setAllPrivilegesList(Object.values(groupedPrivileges)); 
        setPrivilegesList(Object.values(groupedPrivileges));    
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoadError(serverMessage(error, "The users and privileges could not be read. Reload the page."));
      }
    };

    fetchData();
  }, []);
  const fetchUserPrivileges = async (userId) => {
   try {
        const response = await axiosInstance.get(`${URL.USER_PRIVILEGE}?user_id=${userId}`);
        if (shownUser.current !== String(userId)) return;
        const privileges = response.data;
        if (!Array.isArray(privileges)) throw new Error(privileges?.message || "unexpected answer");

        const groupedPrivileges = privileges.reduce((acc, item) => {
          if (!acc[item.title]) acc[item.title] = [];
          acc[item.title].push(item);
          return acc;
        }, {});

      setPrivilegesList(Object.entries(groupedPrivileges).map(([title, privileges]) => ({
        id: title,
        title,
        privileges,
      })));
    } catch (error) {
      console.error("Error fetching user privileges:", error);
      if (shownUser.current !== String(userId)) return;
      setPrivilegesList([]); // nothing, rather than rights that may be wrong
      setSaveError("This user's rights could not be read. Choose the user again.");
    }
  };

  const handleUserChange = (e) => {
    const userId = e.target.value;
    shownUser.current = String(userId);
    setSelectedUserId(userId);
    setSaveError("");
    setPrivilegesList([]);
    if (userId) fetchUserPrivileges(userId);
  };

  const toggleCollapse = (id) => setCollapseState(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleModal = () => setModalOpen(prev => !prev);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPrivilege(prev => ({ ...prev, [name]: value, ...(name === "title" && { titleid: value }) }));
  };

  // Saves the given rights, then shows what the server has, not what was clicked.
  const saveLevels = async (privileges, level, userId) => {
    if (saving) return;
    setSaving(true);
    setSaveError("");
    const failed = [];
    for (const priv of privileges) {
      try {
        const { data } = await axiosInstance.post(
          URL.UPDATE_USER_PRIVILEGE,
          { userId: parseInt(userId), privilegeId: parseInt(priv.id), privilegeType: level }
        );
        const refused = refusalIn(data); // answered with 200
        if (refused) failed.push(`${priv.subtitle || priv.id}: ${refused}`);
      } catch (error) {
        console.error(`Error updating ${priv.subtitle}:`, error);
        failed.push(`${priv.subtitle || priv.id}: ${serverMessage(error, "not saved")}`);
      }
    }
    await fetchUserPrivileges(userId);
    if (failed.length && shownUser.current === String(userId)) {
      setSaveError(`${failed.length} of ${privileges.length} not saved. ${failed.slice(0, 3).join("; ")}`);
    }
    setSaving(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
    const text = (isAddingTitle ? newPrivilege.title : newPrivilege.subtitle).trim();
    if (!text || (!isAddingTitle && !newPrivilege.titleid)) {
      alert(isAddingTitle ? "Enter the title." : "Choose a title and enter the subtitle.");
      return;
    }
    setSaving(true);
    try {
      const { data } = isAddingTitle
        ? await axiosInstance.post(URL.SET_TITLE, { title: text })
        : await axiosInstance.post(URL.SET_SUBTITLE, { titleId: parseInt(newPrivilege.titleid, 10), subtitle: text });
      const refused = refusalIn(data);
      alert(refused || data?.message || "Added.");
      if (!refused) window.location.reload();
    } catch (err) {
      alert(serverMessage(err, "It could not be added. Please try again."));
    } finally {
      setSaving(false);
    }
  };

  // ---- view helpers (standard permission matrix) ----
  const LEVELS = [[0, "None", "bi-slash-circle"], [1, "View", "bi-eye"], [2, "Edit", "bi-pencil"]];
  const selectedUser = userList.find((u) => String(u.user_id) === String(selectedUserId));
  const term = userSearch.trim().toLowerCase();
  const users = userList.filter((u) => !term || `${u.user_name} ${u.name || ""}`.toLowerCase().includes(term));
  const pterm = permSearch.trim().toLowerCase();
  const groups = privilegesList
    .map((g) => ({ ...g, shown: g.privileges.filter((p) => !pterm || `${g.title} ${p.subtitle}`.toLowerCase().includes(pterm)) }))
    .filter((g) => g.shown.length);
  const allPrivs = selectedUserId ? privilegesList.flatMap((g) => g.privileges) : [];
  const countOf = (v) => allPrivs.filter((p) => Number(p.privilege_value) === v).length;
  const groupLevel = (g) => {
    const vals = [...new Set(g.privileges.map((p) => Number(p.privilege_value)))];
    return vals.length === 1 ? vals[0] : null;
  };
  const initialsOf = (u) => String(u.name || u.user_name || "?").split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((x) => x[0].toUpperCase()).join("");

  const Segmented = ({ value, onChange, disabled, small }) => (
    <div className={`perm-seg ${small ? "perm-seg-sm" : ""}`}>
      {LEVELS.map(([v, t, icon]) => (
        <button key={v} type="button" disabled={disabled}
                className={`perm-seg-btn lvl-${v} ${Number(value) === v ? "active" : ""}`}
                onClick={(e) => { e.stopPropagation(); onChange(v); }}>
          <i className={`bi ${icon}`}></i><span>{t}</span>
        </button>
      ))}
    </div>
  );

  return (
    <>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <h1 className="page-title mb-0 me-auto">Privileges</h1>
        <Button color="light" onClick={() => setAssignModalOpen(true)}><i className="bi bi-files me-1"></i>Copy from another user</Button>
        <Button color="primary" onClick={toggleModal}><i className="bi bi-plus-lg me-1"></i>Add privilege</Button>
      </div>

      {loadError && <div className="alert alert-danger py-2">{loadError}</div>}
      <Row className="g-3">
        <Col lg={4} xl={3}>
          <Card className="h-100">
            <CardBody className="p-3">
              <div className="position-relative mb-3">
                <i className="bi bi-search position-absolute text-muted" style={{ left: 12, top: 9 }}></i>
                <Input style={{ paddingLeft: 34 }} placeholder="Search users" value={userSearch} onChange={(e) => setUserSearch(e.target.value)} />
              </div>
              <div className="perm-users">
                {users.map((u) => (
                  <button key={u.user_id} type="button"
                          className={`perm-user ${String(u.user_id) === String(selectedUserId) ? "active" : ""}`}
                          onClick={() => handleUserChange({ target: { value: String(u.user_id) } })}>
                    <span className="user-avatar bg-primary">{initialsOf(u)}</span>
                    <span className="min-w-0 text-start">
                      <span className="d-block fw-semibold text-truncate">{u.name || u.user_name}</span>
                      <span className="d-block small text-muted text-truncate">{u.user_name}</span>
                    </span>
                  </button>
                ))}
                {!users.length && <div className="text-muted small text-center py-4">No users</div>}
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col lg={8} xl={9}>
          {!selectedUser ? (
            <Card className="h-100"><CardBody className="d-flex flex-column align-items-center justify-content-center text-center py-5">
              <div className="choice-icon mb-3" style={{ width: 56, height: 56, fontSize: 24 }}><i className="bi bi-person-check"></i></div>
              <h5 className="fw-bold">Choose a user</h5>
              <p className="text-muted mb-0">Pick a user on the left to see and change what they can open in the LMS.</p>
            </CardBody></Card>
          ) : (
            <Card><CardBody>
              <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                <span className="user-avatar bg-primary" style={{ width: 44, height: 44 }}>{initialsOf(selectedUser)}</span>
                <div className="me-auto">
                  <div className="fw-bold fs-5">{selectedUser.name || selectedUser.user_name}</div>
                  <div className="text-muted small">{selectedUser.user_name}</div>
                </div>
                <div className="d-flex gap-2">
                  <span className="perm-chip lvl-2"><i className="bi bi-pencil me-1"></i>{countOf(2)} edit</span>
                  <span className="perm-chip lvl-1"><i className="bi bi-eye me-1"></i>{countOf(1)} view</span>
                  <span className="perm-chip lvl-0"><i className="bi bi-slash-circle me-1"></i>{countOf(0)} none</span>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
                <div className="position-relative flex-grow-1" style={{ maxWidth: 340 }}>
                  <i className="bi bi-search position-absolute text-muted" style={{ left: 12, top: 7 }}></i>
                  <Input bsSize="sm" style={{ paddingLeft: 34 }} placeholder="Search permissions" value={permSearch} onChange={(e) => setPermSearch(e.target.value)} />
                </div>
                <Button size="sm" color="light" onClick={() => setCollapseState(Object.fromEntries(privilegesList.map((g) => [g.id ?? g.title_id, true])))}>Expand all</Button>
                <Button size="sm" color="light" onClick={() => setCollapseState({})}>Collapse all</Button>
              </div>

              {saveError && <div className="alert alert-danger py-2">{saveError}</div>}
              {groups.map((group) => {
                const key = group.id ?? group.title_id;
                const open = !!collapseState[key] || !!pterm;
                return (
                  <div key={key} className="perm-group">
                    <div className="perm-group-head" onClick={() => toggleCollapse(key)}>
                      <i className={`bi ${open ? "bi-chevron-down" : "bi-chevron-right"} text-muted`}></i>
                      <div className="me-auto min-w-0">
                        <div className="fw-semibold text-truncate">{group.title || "General"}</div>
                        <div className="small text-muted">{group.privileges.length} permission{group.privileges.length === 1 ? "" : "s"}
                          {groupLevel(group) === null ? " · mixed" : ""}</div>
                      </div>
                      <Segmented value={groupLevel(group)} disabled={saving} onChange={(v) => saveLevels(group.privileges, v, selectedUserId)} />
                    </div>
                    <Collapse isOpen={open}>
                      <div className="perm-rows">
                        {group.shown.map((priv) => (
                          <div key={priv.privilege || priv.id} className="perm-row">
                            <div className="min-w-0 me-auto">
                              <div className="text-truncate">{priv.subtitle || "N/A"}</div>
                            </div>
                            <Segmented small value={priv.privilege_value}
                                       disabled={saving}
                                       onChange={(v) => saveLevels([priv], v, selectedUserId)} />
                          </div>
                        ))}
                      </div>
                    </Collapse>
                  </div>
                );
              })}
              {!groups.length && !saveError && <div className="text-muted text-center py-4">No permissions match</div>}
            </CardBody></Card>
          )}
        </Col>
      </Row>

      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>Add New Privilege</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label for="title">Title</Label>
              {isAddingTitle ? (
                <>
                  <Input
                    type="text"
                    name="title"
                    id="title"
                    placeholder="Enter new title"
                    value={newPrivilege.title}
                    onChange={handleInputChange}
                    required
                  />
                  <Button color="link" size="sm" onClick={() => {
                    setIsAddingTitle(false);
                    setNewPrivilege(prev => ({ ...prev, title: "" }));
                  }}>
                    ← Back to title list
                  </Button>
                </>
              ) : (
                <Input
                  type="select"
                  name="title"
                  id="title"
                  value={newPrivilege.title}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === "__add_new__") {
                      setIsAddingTitle(true);
                      setNewPrivilege(prev => ({ ...prev, title: "" }));
                    } else {
                      handleInputChange(e);
                    }
                  }}
                  required
                >
                  <option value="">--Select Title--</option>
                  {[...new Map(allPrivilegesList.map(item => [item.title_id, item])).values()].map((item, index) => (
                    <option key={index} value={item.title_id}>{item.title}</option>
                  ))}
                  <option value="__add_new__">+ Add New Title</option>
                </Input>
              )}
            </FormGroup>

            {!isAddingTitle && (
              <FormGroup>
                <Label for="subtitle">Subtitle</Label>
                <Input
                  type="text"
                  name="subtitle"
                  id="subtitle"
                  value={newPrivilege.subtitle}
                  onChange={handleInputChange}
                />
              </FormGroup>
            )}
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button color="light" onClick={toggleModal}>Cancel</Button>
          <Button color="primary" disabled={saving} onClick={handleSubmit}>Submit</Button>
        </ModalFooter>
      </Modal>

      <SetAssignModal
        assignModalOpen={assignModalOpen}
        setAssignModalOpen={setAssignModalOpen}
        selectedUserA={selectedUserA}
        selectedUserB={selectedUserB}
        setSelectedUserA={setSelectedUserA}
        setSelectedUserB={setSelectedUserB}
        userList={userList}
        isOpen={assignModalOpen}
        toggle={() => setAssignModalOpen(!assignModalOpen)}
      />

    </>
  );


};

export default Privilege;
