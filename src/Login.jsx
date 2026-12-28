import React, { useState } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { URL } from "./api";
import brand from "./config/brand";
import { serverMessage } from "./serverMessage";
import { isLoggedIn, saveSession } from "./session";

// Username and password only: there is no second step.
const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ user_name: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (isLoggedIn()) return <Navigate to="/Dashboard" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const { data } = await axios.post(URL.USER_LOGIN, form);
      if (!data?.token) throw new Error("no token in the answer");
      saveSession(data);
      navigate("/Dashboard", { replace: true });
    } catch (err) {
      const otherwise = err.request && !err.response
        ? "The server could not be reached. Please try again."
        : "Could not log in. Please try again.";
      toast.error(serverMessage(err, otherwise), { position: "top-center" });
      setBusy(false);
    }
  };

  return (
    <div className="login-page login-aurika">
      <div className="login-brand">
        <div className="login-brand-logo"><span className="logo-pill"><brand.Logo /></span></div>
        <div>
          <span className="login-tag">NBFC Loan Management System</span>
          <h1>Run every loan from application to last EMI</h1>
          <p>{brand.title} keeps your lending team on one page, from credit check to disbursal and collection.</p>
          <ul>
            <li><i className="bi bi-speedometer2"></i> Credit checks with your own lending rules</li>
            <li><i className="bi bi-bank"></i> Disbursals and payout approvals in one place</li>
            <li><i className="bi bi-calendar-check"></i> EMIs, overdue loans and collections every day</li>
            <li><i className="bi bi-shield-lock"></i> Staff access by role</li>
          </ul>
        </div>
        <small>© {new Date().getFullYear()} {brand.name}</small>
      </div>

      <div className="login-form-side">
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="login-card-logo"><brand.Logo /></div>
          <h2>Log in to {brand.title}</h2>
          <p className="text-muted mb-4">Enter the username and password given by your administrator.</p>

          <label className="form-label small fw-semibold" htmlFor="login-user">Username</label>
          <div className="login-input mb-3">
            <i className="bi bi-person"></i>
            <input id="login-user" type="text" name="user_name" className="form-control" placeholder="Enter your username"
                   value={form.user_name} onChange={handleChange} required autoFocus autoComplete="username" />
          </div>

          <label className="form-label small fw-semibold" htmlFor="login-pass">Password</label>
          <div className="login-input mb-2">
            <i className="bi bi-lock"></i>
            <input id="login-pass" type={showPassword ? "text" : "password"} name="password" className="form-control" placeholder="Enter your password"
                   value={form.password} onChange={handleChange} required autoComplete="current-password" />
            <button type="button" className="login-eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>
              <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
            </button>
          </div>

          <div className="text-end mb-4">
            <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none" onClick={() => setShowPopup(true)}>Forgot password?</button>
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold" disabled={busy}>{busy ? "Please wait…" : "Log in"}</button>
        </form>
        <ToastContainer />
      </div>

      {showPopup && (
        <div className="login-popup" onClick={() => setShowPopup(false)}>
          <div className="login-popup-card" onClick={(e) => e.stopPropagation()}>
            <div className="choice-icon mx-auto mb-3"><i className="bi bi-key"></i></div>
            <h5 className="fw-bold">Forgot password</h5>
            <p className="text-muted small mb-4">Please contact your administrator to reset it.</p>
            <button type="button" className="btn btn-primary px-4" onClick={() => setShowPopup(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
