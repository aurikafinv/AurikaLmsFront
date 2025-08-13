// const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// const privilege = JSON.parse(localStorage.getItem("privilege") || "{}");


// if (!privilege) {
//     window.location.reload();
// }

// const PrivilegeList = {
  
//   Login: !!privilege["32TMN5JG"],
//   customerDetailsView: !!privilege["4XOZPPXG"],



// };

// export default PrivilegeList;

const getPrivilegeList = () => {
  const privilege = JSON.parse(localStorage.getItem("privilege") || "{}");
  return {
    Login: !!privilege["32TMN5JG"],
    customerDetailsView: !!privilege["4XOZPPXG"],
  };
};

export default getPrivilegeList;

