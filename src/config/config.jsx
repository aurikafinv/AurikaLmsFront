// Backend address. REACT_APP_API_BASE_URL (see .env.example) wins; without it the address is chosen by
// the host the panel is opened on, and any other host uses the local backend.
const BACKENDS = {
  "13.126.110.172": "http://13.203.130.234:8095", // AWS server
};

const fromEnv = (process.env.REACT_APP_API_BASE_URL || "").trim().replace(/\/+$/, "");

const config = {
  API_BASE_URL: fromEnv || BACKENDS[window.location.hostname] || "http://localhost:8095",
};

export default config;
