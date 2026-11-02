
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import axios from "axios";

function UserLogin() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/user/login",
        data
      );

      alert(res.data.msg);

      if (res.data.msg === "Login Successfully") {

        localStorage.setItem("userId", res.data.user._id);
        localStorage.setItem("userName", res.data.user.name);

        navigate("/user");

      }

    } catch (er) {

      console.log(er);
      alert("Server Error");

    }

  };

  return (
    <div className="container-fluid p-0">
      <div className="row g-0 min-vh-100">

        {/* Left Section */}

        <div
          className="col-md-8 d-flex justify-content-center align-items-center text-white"
          style={{
            background:
              "linear-gradient(135deg,#1e3a8a,#1d4ed8,#0f766e)",
          }}
        >
          <div style={{ maxWidth: "500px" }}>

            <div className="text-center mb-5">
              <img src={logo} width="90" alt="Logo" />

              <h2 className="fw-bold mt-4">
                Lalit Narayan Mithila University
              </h2>

              <p className="mt-3 text-light">
                Grievance Redressal System — Submit, track
                and resolve your complaints easily.
              </p>
            </div>

            <div className="mt-5">

              <div className="d-flex align-items-center mb-4">
                <span className="badge bg-primary rounded-circle p-3">
                  📄
                </span>

                <span className="ms-3">
                  Submit complaints online instantly
                </span>
              </div>

              <div className="d-flex align-items-center mb-4">
                <span className="badge bg-primary rounded-circle p-3">
                  ⏰
                </span>

                <span className="ms-3">
                  Track status in real time
                </span>
              </div>

              <div className="d-flex align-items-center mb-4">
                <span className="badge bg-primary rounded-circle p-3">
                  🛡️
                </span>

                <span className="ms-3">
                  Secure & confidential process
                </span>
              </div>

              <div className="d-flex align-items-center">
                <span className="badge bg-primary rounded-circle p-3">
                  💬
                </span>

                <span className="ms-3">
                  Discuss issues in the forum
                </span>
              </div>

            </div>

          </div>
        </div>

        {/* Right Section */}

        <div className="col-md-4 bg-white d-flex align-items-center justify-content-center">

          <div className="w-100 p-4" style={{ maxWidth: "420px" }}>

            <div className="text-center mb-4">

              <img src={logo} width="70" alt="" />

              <h2 className="fw-bold mt-3">
                Welcome Back 👋
              </h2>

              <p className="text-muted">
                Sign in to your student account to continue.
              </p>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">

                <label className="form-label">
                  Email Address
                </label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="you@example.com"
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-2">

                <label className="form-label">
                  Password
                </label>

                <div className="input-group">

                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Enter your password"
                    name="password"
                    value={data.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    👁
                  </button>

                </div>

              </div>

              <div className="text-end mb-4">

                <a href="#" className="text-decoration-none">
                  Forgot Password?
                </a>

              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 py-2"
                style={{
                  background:
                    "linear-gradient(to right,#3b82f6,#6366f1)",
                  border: "none",
                }}
              >
                Sign In
              </button>

            </form>

            <div className="text-center mt-4">

              Don't have an account?

              <Link
                to="/user-register"
                className="text-decoration-none ms-2 fw-bold"
              >
                Create Account
              </Link>

            </div>

            <div className="text-center mt-3">

              <Link
                to="/"
                className="text-decoration-none"
              >
                ← Back to Home
              </Link>

            </div>

            <hr />

            <p className="text-center text-muted small">
              © 2024 LNM University Grievance Redressal System
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default UserLogin;