// const hostname = window.location.hostname;

// const CONFIG_MAP = {
//   "localhost": {
//     ENV_LABEL: "local",
//     API_BASE_URL: "http://localhost:8095",
//   },

// };

// const config = CONFIG_MAP[hostname] || {
//   ENV_LABEL: "local",
//   API_BASE_URL: "http://13.203.130.234:8095",
// };

// export default config;

const config = {
  // API_BASE_URL: "http://13.203.130.234:8095", // live backend
  API_BASE_URL: "https://api.peday.money", // live backend
  // API_BASE_URL: "http://localhost:8095", // local backend
};

export default config;

