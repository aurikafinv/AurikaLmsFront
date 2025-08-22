// import React, { useState } from "react";
// import axios from "axios";
// import { URL } from "./api";
// import { useNavigate } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';

// const Login = () => {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     user_name: "",
//     password: "",
//   });

//   const [, setError] = useState("");

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(""); // clear old errors

//     try {
//       const res = await axios.post(URL.USER_LOGIN, form, {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });

//       const msg = res?.data?.message || "Login successful";
//       toast.success(msg, { position: "top-center" });

//         localStorage.setItem("authToken", res.data.token);
//         localStorage.setItem("privilege", res.data.privilege);
//         localStorage.setItem("username", res.data.user_name);
//         navigate("/Dashboard");

//     } catch (err) {
//       const msg = err.response?.data?.message || err.response?.data?.error ||  "Invalid credentials";
//       toast.error(msg, { position: "top-center" });
//       setError(msg);
//     }
//   };

//   return (
//     <div
//       style={{
//         height: "100vh",
//         backgroundColor: "#f0f4f8",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//       }}
//     >
//       <form
//         onSubmit={handleSubmit}
//         style={{
//           backgroundColor: "#fff",
//           padding: "40px",
//           borderRadius: "12px",
//           boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
//           width: "350px",
//           display: "flex",
//           flexDirection: "column",
//         }}
//       >
//         <h2 style={{ textAlign: "center", color: "#2c3e50", marginBottom: "20px" }}>
//           Login to PeDayLMS
//         </h2>

//         <input
//           type="text"
//           name="user_name"
//           placeholder="Username"
//           value={form.user_name}
//           onChange={handleChange}
//           required
//           style={{
//             padding: "12px",
//             marginBottom: "15px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//             fontSize: "16px",
//           }}
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={handleChange}
//           required
//           style={{
//             padding: "12px",
//             marginBottom: "15px",
//             border: "1px solid #ccc",
//             borderRadius: "6px",
//             fontSize: "16px",
//           }}
//         />

//         <button
//           type="submit"
//           style={{
//             padding: "12px",
//             backgroundColor: "#2c3e50",
//             color: "white",
//             border: "none",
//             borderRadius: "6px",
//             fontSize: "16px",
//             cursor: "pointer",
//           }}
//         >
//           Login
//         </button>

//         <ToastContainer />
//       </form>
//     </div>
//   );
// };

// export default Login;



import React, { useState } from "react";
import axios from "axios";
import { URL } from "./api";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    user_name: "",
    password: "",
  });

  const [, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(URL.USER_LOGIN, form, {
        headers: { "Content-Type": "application/json" },
      });

      const msg = res?.data?.message || "Login successful";
      toast.success(msg, { position: "top-center" });

      localStorage.setItem("authToken", res.data.token);
      localStorage.setItem("privilege", res.data.privilege);
      localStorage.setItem("username", res.data.user_name);
      localStorage.setItem("userId", res.data.user_id);
      navigate("/Dashboard");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Invalid credentials";
      toast.error(msg, { position: "top-center" });
      setError(msg);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "#f5f7fa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
        position: "relative",
      }}
    >
      {/* Blue top strip */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "120px", // ~2 inch strip
          background: "#3498db",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.2)", // subtle shadow
          zIndex: 1,
        }}
      ></div>

      {/* Login form */}
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          width: "380px",
          display: "flex",
          flexDirection: "column",
          zIndex: 2,
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#2c3e50",
            marginBottom: "25px",
            fontSize: "22px",
            fontWeight: "600",
          }}
        >
          Login to PeDayLMS
        </h2>

        <input
          type="text"
          name="user_name"
          placeholder="Username"
          value={form.user_name}
          onChange={handleChange}
          required
          style={{
            padding: "14px",
            marginBottom: "18px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            fontSize: "15px",
            outline: "none",
            transition: "0.3s",
          }}
          onFocus={(e) => (e.target.style.border = "1px solid #3498db")}
          onBlur={(e) => (e.target.style.border = "1px solid #ddd")}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={{
            padding: "14px",
            marginBottom: "12px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            fontSize: "15px",
            outline: "none",
            transition: "0.3s",
          }}
          onFocus={(e) => (e.target.style.border = "1px solid #3498db")}
          onBlur={(e) => (e.target.style.border = "1px solid #ddd")}
        />

        {/* Forgot Password */}
        <span
          onClick={() => setShowPopup(true)}
          style={{
            textAlign: "right",
            marginBottom: "20px",
            fontSize: "14px",
            color: "#3498db",
            cursor: "pointer",
          }}
        >
          Forgot Password?
        </span>

        <button
          type="submit"
          style={{
            padding: "14px",
            background: "#3498db",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#2980b9")}
          onMouseOut={(e) => (e.target.style.background = "#3498db")}
        >
          Login
        </button>

        <ToastContainer />
      </form>

      {/* Forgot Password Popup */}
      {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "10px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
              width: "300px",
              textAlign: "center",
            }}
          >
            <h3 style={{ marginBottom: "15px", color: "#2c3e50" }}>
              Forgot Password
            </h3>
            <p style={{ fontSize: "14px", color: "#555", marginBottom: "20px" }}>
              Please contact to the administrator
            </p>
            <button
              onClick={() => setShowPopup(false)}
              style={{
                padding: "10px 20px",
                background: "#3498db",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;

