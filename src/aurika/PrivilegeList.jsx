// A damaged value means no rights, not a panel that does not open.
const storedPrivileges = () => {
  try {
    return JSON.parse(localStorage.getItem("privilege")) || {};
  } catch (e) {
    return {};
  }
};

/** The codes are those of the privilege table (aurika_schema.sql): 1 may see, 2 may change. */
const getPrivilegeList = () => {
  const privilege = storedPrivileges();
  const sees = (code) => !!privilege[code];
  const changes = (code) => privilege[code] === 2;
  return {
    customerTabView: sees("AUIU0K08"),
    customerDetailsView: sees("4XOZPPXG"),
    customerEdit: changes("4XOZPPXG"),
    loanTabView: sees("TV1M7XWP"),
    loanDetailsView: sees("66NEFO0J"),
    disbursementTabView: sees("3VJZ3DKS"),
    disbursementUpload: changes("DISBUPLD"),
    paymentAdd: changes("PAYADD01"),
    paymentCorrect: changes("PAYROLL1"),
    loanClose: changes("LOANCLOS"),
    paymentEntry: changes("PAYADD01") || changes("LOANCLOS"),
    loanNote: changes("66NEFO0J"),
    grievanceTabView: sees("GRIEVNC1"),
    grievanceEdit: changes("GRIEVNC1"),
    chargeNow: changes("CHARGE01"),
    todayEmiTabView: sees("JS55B2XW"),
    overDewTabView: sees("N0UEATFY"),
    collectionTabView: sees("E2VPNFMX"),
    reportingTabView: sees("Q8VWM6XT"),
    lspTabView: sees("LSPVIEW1"),
    lspEdit: changes("LSPEDIT1"),
    webhookTabView: sees("WEBHOOK1"),
    employeeTabView: sees("ZND65G0H"),
    addEmployeeTabView: sees("5VDYYIFJ"),
    employeeEdit: changes("2KQGMEZO"),
    privilegeTabView: sees("MJ7L3MGJ"),
  };
};

export default getPrivilegeList;
