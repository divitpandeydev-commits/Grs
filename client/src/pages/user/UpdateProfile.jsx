import React, { useState, useEffect } from "react";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import axios from "axios";

const UpdateProfile = () => {

  const [data, setData] = useState({
    name: "",
    father: "",
    gender: "",
    dob: "",
    email: "",
    mobile: "",
    address: "",
    course: "",
    college: "",
    session: "",
  });
  const userId = localStorage.getItem("userId");

  useEffect(() => {

    if (userId) {
      fetchProfile();
    }

  }, [userId]);
  const fetchProfile = async () => {


    try {

      const res = await axios.get(
        `http://localhost:5000/api/user/profile/${userId}`
      );


      const user = res.data.user;

      setData({
        name: user.name,
        father: user.father,
        gender: user.gender,
        dob: user.dob,
        email: user.email,
        mobile: user.mobile,
        address: user.address,
        course: user.course,
        college: user.collegeId?.name || "",
        session: user.sessionId?.name || "",
      });

    } catch (er) {

      console.log(er);

    }

  };
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        `http://localhost:5000/api/user/update/${userId}`,
        data
      );

      alert(res.data.msg);

      fetchProfile();
    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.msg || "Something went wrong"
      );
    }
  };
  return (
    <div className="container mt-4">
      <Card className="shadow">

        <Card.Header
          className="text-white p-4"
          style={{
            background: "linear-gradient(to right, #0d6efd, #4b00ff)"
          }}
        >
          <h3>Update Profile</h3>
          <p className="mb-0">
            Manage your personal information
          </p>
        </Card.Header>

        <Card.Body>

          {/* Profile Photo */}

          <h6 className="fw-bold mb-3">
            PROFILE PHOTO
          </h6>

          <Form.Group className="mb-4">
            <Form.Control type="file" />
          </Form.Group>

          {/* Personal Information */}

          <h6 className="fw-bold mb-3">
            PERSONAL INFORMATION
          </h6>

          <div className="row">

            <div className="col-md-6 mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={data.name}
                onChange={handleChange}
                placeholder="Enter Full Name"
              />
            </div>

            <div className="col-md-6 mb-3">
              <Form.Label>Father's Name</Form.Label>
              <Form.Control
                type="text"
                name="father"
                value={data.father}
                onChange={handleChange}
                placeholder="Father's Name"
              />
            </div>

            <div className="col-md-6 mb-3">
              <Form.Label>Gender</Form.Label>

              <Form.Select
                name="gender"
                value={data.gender}
                onChange={handleChange}
              >
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </Form.Select>
            </div>

            <div className="col-md-6 mb-3">
              <Form.Label>Date of Birth</Form.Label>
              <Form.Control
                type="date"
                name="dob"
                value={data.dob}
                onChange={handleChange}
              />
            </div>

          </div>

          {/* Contact */}

          <h6 className="fw-bold mt-4 mb-3">
            CONTACT
          </h6>

          <div className="row">

            <div className="col-md-6 mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={data.email}
                readOnly
              />
            </div>

            <div className="col-md-6 mb-3">
              <Form.Label>Mobile</Form.Label>
              <Form.Control
                type="text"
                name="mobile"
                value={data.mobile}
                onChange={handleChange}
                placeholder="10-digit number"
              />
            </div>

            <div className="col-md-12 mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                type="text"
                name="address"
                value={data.address}
                onChange={handleChange}
                placeholder="Enter Address"
              />
            </div>

          </div>

          {/* Academic Details */}

          <h6 className="fw-bold mt-4 mb-3">
            ACADEMIC DETAILS
          </h6>

          <div className="row">

            <div className="col-md-4 mb-3">
              <Form.Label>Course</Form.Label>
              <Form.Control
                type="text"
                value={data.course}
                readOnly
              />
            </div>

            <div className="col-md-4 mb-3">
              <Form.Label>College</Form.Label>
              <Form.Control
                type="text"
                value={data.college}
                readOnly
              />
            </div>

            <div className="col-md-4 mb-3">
              <Form.Label>Session</Form.Label>
              <Form.Control
                type="text"
                value={data.session}
                readOnly
              />
            </div>

          </div>

          <div className="text-end mt-4">
            <Button
              variant="primary"
              onClick={handleSubmit}
            >
              Update Profile
            </Button>
          </div>

        </Card.Body>

      </Card>
    </div>
  );
};

export default UpdateProfile;