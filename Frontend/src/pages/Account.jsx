import { useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";

import "../ui/Account.css";

export default function Account() {
  const [showRegister, setShowRegister] = useState(false);

  const [login, setLogin] = useState({ email: "", password: "" });
  const [reg, setReg] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");

  const openRegister = () => {
    setError("");
    setShowRegister(true);
  };

  const closeRegister = () => {
    setError("");
    setReg({ firstName: "", lastName: "", email: "", password: "", confirm: "" });
    setShowRegister(false);
  };

  const handleLoginChange = (e) =>
    setLogin({ ...login, [e.target.name]: e.target.value });

  const handleRegChange = (e) =>
    setReg({ ...reg, [e.target.name]: e.target.value });

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Sign in:", login);
    alert("Signed in successfully!");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (reg.password !== reg.confirm) {
      setError("Passwords do not match.");
      return;
    }
    console.log("Register:", reg);
    alert("Account created successfully!");
    closeRegister();
  };

  const handleForgot = (e) => {
    e.preventDefault();
    alert("Password reset link will be sent to your email.");
  };

  return (
    <div className="container py-4 acc">
      <h6 className="acc-title mb-4">Account</h6>

      {!showRegister ? (

        <div className="row g-4">
          {/* New here */}
          <div className="col-md-6">
            <div className="acc-card h-100">
              <p className="acc-small mb-2">New here?</p>
              <h6 className="acc-lead mb-3">Registration is free and easy!</h6>

              <ul className="list-unstyled acc-list">
                <li><FaCheck className="me-2" />Faster checkout</li>
                <li><FaCheck className="me-2" />Save multiple shipping addresses</li>
                <li><FaCheck className="me-2" />View and track orders and more</li>
              </ul>

              <button type="button" className="acc-btn mt-3" onClick={openRegister}>
                Create an account
              </button>
            </div>
          </div>

          {/* Already registered */}
          <div className="col-md-6">
            <form className="acc-card h-100" onSubmit={handleLogin}>
              <p className="acc-small mb-2">Already registered?</p>

              <label className="acc-label" htmlFor="loginEmail">Email address</label>
              <input
                id="loginEmail"
                type="email"
                name="email"
                className="form-control acc-input mb-3"
                value={login.email}
                onChange={handleLoginChange}
                required
              />

              <label className="acc-label" htmlFor="loginPassword">Password</label>
              <input
                id="loginPassword"
                type="password"
                name="password"
                className="form-control acc-input mb-3"
                value={login.password}
                onChange={handleLoginChange}
                required
              />

              <div className="d-flex align-items-center gap-3">
                <button type="submit" className="acc-btn">Sign in</button>
                <a href="#" className="acc-link" onClick={handleForgot}>
                  Forgot your password?
                </a>
              </div>
            </form>
          </div>
        </div>
      ) : (
        
        <form className="acc-card" onSubmit={handleRegister}>
          <div className="d-flex justify-content-between align-items-start mb-2">
            <p className="acc-small mb-0">Create an account</p>
            <button type="button" className="acc-close" onClick={closeRegister}>
              <FaTimes className="me-1" />CLOSE
            </button>
          </div>

          {[
            { label: "First name", name: "firstName", type: "text" },
            { label: "Last name", name: "lastName", type: "text" },
            { label: "Email address", name: "email", type: "email" },
            { label: "Password", name: "password", type: "password" },
            { label: "Confirm password", name: "confirm", type: "password" },
          ].map(({ label, name, type }) => (
            <div className="row align-items-center mb-2" key={name}>
              <label
                htmlFor={name}
                className="col-md-5 acc-label text-md-end mb-1 mb-md-0"
              >
                {label}
              </label>
              <div className="col-md-4">
                <input
                  id={name}
                  type={type}
                  name={name}
                  className="form-control acc-input"
                  value={reg[name]}
                  onChange={handleRegChange}
                  required
                />
              </div>
            </div>
          ))}

          {error && (
            <div className="row">
              <div className="col-md-4 offset-md-5 text-danger small mb-2">{error}</div>
            </div>
          )}

          <div className="row">
            <div className="col-md-7 offset-md-5 d-flex align-items-center gap-3">
              <button type="submit" className="acc-btn">Register</button>
              <button type="button" className="acc-link acc-cancel" onClick={closeRegister}>
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}