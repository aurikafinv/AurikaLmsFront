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


const hostname = window.location.hostname;

const CONFIG_MAP = {
  "localhost": {
    ENV_LABEL: "local",
    API_BASE_URL: "http://localhost:8095", // local backend
  },
  "main.dewzyqu37qbwf.amplifyapp.com": {
    ENV_LABEL: "production",
    API_BASE_URL: "http://13.203.130.234:8095", // live backend
  }
};

// Fallback: use production API if hostname not listed
const config = CONFIG_MAP[hostname] || {
  ENV_LABEL: "production",
  API_BASE_URL: "http://13.203.130.234:8095",
};

export default config;
