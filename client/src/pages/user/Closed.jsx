import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Alert from "react-bootstrap/Alert";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import axios from "axios";

const Closed = () => {

    const [complaints, setComplaints] = useState([]);

    const userId = localStorage.getItem("userId");

    useEffect(() => {

        fetchClosedComplaints();

    }, []);

    const fetchClosedComplaints = async () => {

        try {

            const res = await axios.get(
                `http://localhost:5000/api/complaint/user/${userId}`
            );

            const closedComplaints = res.data.complaints.filter(
                (item) => item.status === "Closed"
            );

            setComplaints(closedComplaints);

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="container mt-4">

            <h3 className="mb-4">
                Closed Complaints
            </h3>

            <Row>

                {complaints.map((item) => (

                    <Col
                        md={12}
                        className="mb-4"
                        key={item._id}
                    >

                        <Card className="shadow">

                            <Card.Header className="d-flex justify-content-between align-items-center">

                                <h5 className="mb-0">
                                    {item.title}
                                </h5>

                                <Badge bg="success">
                                    Closed
                                </Badge>

                            </Card.Header>

                            <Card.Body>

                                <p>
                                    <strong>Complaint Type :</strong>{" "}
                                    {item.complaintTypeId?.name}
                                </p>

                                <p>
                                    <strong>Description :</strong>{" "}
                                    {item.description}
                                </p>

                                <p>
                                    <strong>Date :</strong>{" "}
                                    {new Date(item.createdAt).toLocaleDateString()}
                                </p>

                                <hr />

                                <h6>
                                    Admin Reply
                                </h6>
                                                                <Alert
                                    variant={
                                        item.adminReply
                                            ? "success"
                                            : "secondary"
                                    }
                                >

                                    {item.adminReply
                                        ? item.adminReply
                                        : "No reply from admin yet."}

                                </Alert>

                            </Card.Body>

                        </Card>

                    </Col>

                ))}

                {complaints.length === 0 && (

                    <Col md={12}>

                        <Card className="shadow">

                            <Card.Body className="text-center py-5">

                                <h4 className="text-muted">
                                    No Closed Complaints
                                </h4>

                                <p className="text-secondary mb-0">
                                    You don't have any closed complaints.
                                </p>

                            </Card.Body>

                        </Card>

                    </Col>

                )}

            </Row>

        </div>

    );

};

export default Closed;