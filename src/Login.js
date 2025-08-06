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

//       // Optionally store token or user
//         localStorage.setItem("token", res.data.token);
//         navigate("/starter");
//        // allow time for toast to show

//     } catch (err) {
//       const msg = err.response?.data?.message || "Invalid credentials";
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
