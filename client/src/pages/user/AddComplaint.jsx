import React, { useState, useEffect } from "react";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import axios from "axios";

const AddComplaint = () => {

  const [complaintTypes, setComplaintTypes] = useState([]);

  const [data, setData] = useState({
    userId: localStorage.getItem("userId"),
    complaintTypeId: "",
    title: "",
    description: "",
  });

  useEffect(() => {
    fetchComplaintTypes();
  }, []);

  const fetchComplaintTypes = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/api/complainttype/active"
      );

      setComplaintTypes(res.data.complaintType);

    } catch (err) {

      console.log(err);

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

      const res = await axios.post(
        "http://localhost:5000/api/complaint/add",
        data
      );

      alert(res.data.msg);

      setData({
        userId: localStorage.getItem("userId"),
        complaintTypeId: "",
        title: "",
        description: "",
      });

    } catch (err) {

      console.log(err);

      alert("Something went wrong");

    }

  };

  return (

    <div className="container mt-4">

      <Card className="shadow">

        <Card.Header
          className="text-white"
          style={{
            background:
              "linear-gradient(to right,#0d6efd,#4b00ff)"
          }}
        >

          <h3 className="mb-0">
            Register Complaint
          </h3>

        </Card.Header>

        <Card.Body>

          <Form onSubmit={handleSubmit}>

            <Form.Group className="mb-3">

              <Form.Label>
                Complaint Type
              </Form.Label>

              <Form.Select
                name="complaintTypeId"
                value={data.complaintTypeId}
                onChange={handleChange}
              >

                <option value="">
                  Select Complaint Type
                </option>

                {complaintTypes.map((item) => (

                  <option
                    key={item._id}
                    value={item._id}
                  >
                    {item.name}
                  </option>

                ))}

              </Form.Select>

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>
                Complaint Title
              </Form.Label>

              <Form.Control
                type="text"
                name="title"
                value={data.title}
                onChange={handleChange}
                placeholder="Enter Complaint Title"
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>
                Complaint Description
              </Form.Label>

              <Form.Control
                as="textarea"
                rows={6}
                name="description"
                value={data.description}
                onChange={handleChange}
                placeholder="Describe your complaint..."
              />

            </Form.Group>
                        <div className="text-end">

              <Button
                type="submit"
                variant="primary"
              >
                Submit Complaint
              </Button>

            </div>

          </Form>

        </Card.Body>

      </Card>

    </div>

  );
};

export default AddComplaint;