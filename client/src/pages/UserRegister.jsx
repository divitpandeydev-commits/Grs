

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import axios from "axios";

function UserRegister() {

  const navigate = useNavigate();
  const [college, setCollege] = useState([])
  const [session, setSession] = useState([])
  const [data, setData] = useState({
    name: '',
    father: '',
    email: '',
    mobile: '',
    gender: '',
    dob: '',
    password: '',
    sessionId: '',
    collegeId: '',
    course: '',
    enrollment: '',
    address: ''
  })

  const handlefetch = async () => {
    try {
      const res1 = await axios.get('http://localhost:5000/api/college/active');
      console.log(res1);
      setCollege(res1.data.college)
      const res2 = await axios.get('http://localhost:5000/api/session/active')
      setSession(res2.data.session)
      console.log(res2);


    } catch (er) {
      console.log(er);
      alert("Server error")

    }
  }
  useEffect(() => {
    handlefetch();
  }, [])

  const handleChange = (e) => {

    setData({
      ...data,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/user/register",
        data
      );

      alert(res.data.msg);

      if (res.data.msg === "Registered Successfully") {

        navigate("/user-login");

      }

    }

    catch (er) {

      console.log(er);
      alert("Server Error");

    }

  };

  return (
    <div className="container-fluid p-0">
      <div className="row g-0 min-vh-100">

        {/* Left Side */}

        <div
          className="col-md-7 d-flex justify-content-center align-items-center text-white"
          style={{
            background:
              "linear-gradient(135deg,#0f172a,#065f46,#059669)",
          }}
        >
          <div style={{ maxWidth: "450px" }}>
            <div className="text-center mb-5">
              <img src={logo} width="90" alt="" />
              <h2 className="fw-bold mt-4">
                Join the University Portal
              </h2>

              <p className="mt-3">
                Create your account to submit complaints,
                track them and communicate with the university.
              </p>
            </div>

            <div className="mt-5">

              <div className="d-flex mb-4">
                <div
                  className="rounded-circle bg-success text-white d-flex justify-content-center align-items-center"
                  style={{
                    width: 40,
                    height: 40,
                  }}
                >
                  1
                </div>

                <div className="ms-3">
                  <h5>Personal Details</h5>
                  <small>Name, Email, Mobile & Password</small>
                </div>
              </div>

              <div className="d-flex mb-4">
                <div
                  className="rounded-circle bg-success text-white d-flex justify-content-center align-items-center"
                  style={{
                    width: 40,
                    height: 40,
                  }}
                >
                  2
                </div>

                <div className="ms-3">
                  <h5>Academic Details</h5>
                  <small>College, Course & Session</small>
                </div>
              </div>

              <div className="d-flex">
                <div
                  className="rounded-circle bg-success text-white d-flex justify-content-center align-items-center"
                  style={{
                    width: 40,
                    height: 40,
                  }}
                >
                  3
                </div>

                <div className="ms-3">
                  <h5>Start Using GRS</h5>
                  <small>Register and submit complaints.</small>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Right Side */}

        <div
          className="col-md-5 bg-white d-flex align-items-center justify-content-center"
        >
          <div className="w-100 p-4" style={{ maxWidth: "600px" }}>

            <div className="text-center mb-4">
              <img src={logo} width="70" alt="" />

              <h2 className="fw-bold mt-3">
                Create Account
              </h2>

              <p className="text-muted">
                Fill in your information to create your account.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Full Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Full Name"
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Father's Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Father's Name"
                    name="father"
                    value={data.father}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="you@email.com"
                    name="email"
                    value={data.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Mobile Number
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="10-digit mobile"
                    name="mobile"
                    value={data.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    College
                  </label>

                  <select
                    className="form-select"
                    name="collegeId"
                    value={data.collegeId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select College</option>

                    {college.map((item) => (
                      <option
                        key={item._id}
                        value={item._id}
                      >
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Course
                  </label>

                  <select
                    className="form-select"
                    name="course"
                    value={data.course}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Course</option>
                    <option>B.Tech</option>
                    <option>BCA</option>
                    <option>MCA</option>
                    <option>M.Tech</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Session
                  </label>

                  <select
                    className="form-select"
                    name="sessionId"
                    value={data.sessionId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Session</option>
                    {session.map((item) => (
                      <option
                        key={item._id}
                        value={item._id}
                      >
                        {item.name}
                      </option>
                    ))}

                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Enrollment Number
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enrollment Number"
                    name="enrollment"
                    value={data.enrollment}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Gender
                  </label>

                  <select
                    className="form-select"
                    name="gender"
                    value={data.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Date of Birth
                  </label>

                  <input
                    type="date"
                    className="form-control"
                    name="dob"
                    value={data.dob}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12 mb-3">
                  <label className="form-label">
                    Address
                  </label>

                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Enter Address"
                    name="address"
                    value={data.address}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="col-12 mb-4">
                  <label className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Create Password"
                    name="password"
                    value={data.password}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <button
                type="submit"
                className="btn btn-success w-100 py-2"
              >
                Create Account →
              </button>

            </form>

            <div className="text-center mt-4">

              Already have an account?

              <Link
                to="/user-login"
                className="text-decoration-none ms-2"
              >
                Sign In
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

          </div>
        </div>

      </div>
    </div>
  );
}

export default UserRegister;


