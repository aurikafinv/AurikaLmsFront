import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Form,
  FormGroup,
  Label,
  Input
} from "reactstrap";
import { URL } from '../api';
import axiosInstance from '../request';
import { refusalIn, serverMessage } from "../serverMessage";

const SetAssignModal = ({
  assignModalOpen,
  setAssignModalOpen,
  selectedUserA,
  setSelectedUserA,
  selectedUserB,
  setSelectedUserB,
  userList
}) => {

  const handleAssign = async () => {
    if (!selectedUserA || !selectedUserB) {
      alert("Please select both users");
      return;
    }

    if (selectedUserA === selectedUserB) {
      alert("Choose two different users");
      return;
    }
    const nameOf = (id) => userList.find((u) => String(u.user_id) === String(id))?.user_name || id;
    if (!window.confirm(`Copy the privileges of ${nameOf(selectedUserA)} to ${nameOf(selectedUserB)}?`)) return;

    try {
      const { data } = await axiosInstance.post(URL.ASSIGN_BULK_PRIVILEGE, {
        from_user_id: selectedUserA,
        to_user_id: selectedUserB,
      });
      const refused = refusalIn(data);
      alert(refused || "Privileges assigned successfully");
      if (!refused) setAssignModalOpen(false);
    } catch (error) {
      alert(serverMessage(error, "Something went wrong while assigning privileges"));
    }
  };

  return (
    <Modal isOpen={assignModalOpen} toggle={() => setAssignModalOpen(false)}>
      <ModalHeader toggle={() => setAssignModalOpen(false)}>Assign Privileges</ModalHeader>
      <ModalBody>
        <Form>
          <FormGroup>
            <Label for="userA">Privileges From</Label>
            <Input
              type="select"
              id="userA"
              value={selectedUserA}
              onChange={(e) => setSelectedUserA(e.target.value)}
            >
              <option value="">--Select User--</option>
              {userList.map(user => (
                <option key={user.user_id} value={user.user_id}>
                  {user.user_name} -- {user.name}
                </option>
              ))}
            </Input>
          </FormGroup>

          <FormGroup>
            <Label for="userB">Privileges To</Label>
            <Input
              type="select"
              id="userB"
              value={selectedUserB}
              onChange={(e) => setSelectedUserB(e.target.value)}
            >
              <option value="">--Select User--</option>
              {userList.map(user => (
                <option key={user.user_id} value={user.user_id}>
                  {user.user_name} -- {user.name}
                </option>
              ))}
            </Input>
          </FormGroup>
        </Form>
      </ModalBody>
      <ModalFooter>
        <Button color="primary" onClick={handleAssign}>Assign</Button>
      </ModalFooter>
    </Modal>
  );
};

export default SetAssignModal;
