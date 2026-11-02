import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import axios from "axios";

const Complaints = () => {

    const [complaints, setComplaints] = useState([]);

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/complaint/all"
            );

            setComplaints(res.data.complaints);

        } catch (err) {

            console.log(err);

        }

    };

    const handleStatusChange = (index, value) => {

        const temp = [...complaints];
        temp[index].status = value;
        setComplaints(temp);

    };

    const handleReplyChange = (index, value) => {

        const temp = [...complaints];
        temp[index].adminReply = value;
        setComplaints(temp);

    };

    const updateComplaint = async (item) => {

        try {

            const res = await axios.put(
                `http://localhost:5000/api/complaint/update/${item._id}`,
                {
                    status: item.status,
                    adminReply: item.adminReply
                }
            );

            alert(res.data.msg);

            fetchComplaints();

        } catch (err) {

            console.log(err);

        }

    };

    const getBadge = (status) => {

        switch (status) {

            case "Pending":
                return "warning";

            case "In Progress":
                return "info";

            case "Not Proceed":
                return "danger";

            case "Closed":
                return "success";

            default:
                return "secondary";
        }

    };

    return (

        <div className="container-fluid mt-3">

            <Card className="shadow">

                <Card.Header className="bg-white d-flex justify-content-between align-items-center">

                    <h4 className="mb-0">
                        Complaint Management
                    </h4>

                    <Badge bg="primary">
                        {complaints.length}
                    </Badge>

                </Card.Header>

                <Card.Body>

                    <Table
                        bordered
                        hover
                        responsive
                        className="align-middle"
                    >

                        <thead className="table-light">

                            <tr>

                                <th>#</th>
                                <th>Student</th>
                                <th>Complaint Type</th>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Admin Reply</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {complaints.map((item, index) => (

                                <tr key={item._id}>

                                    <td>{index + 1}</td>

                                    <td>

                                        <strong>
                                            {item.userId?.name}
                                        </strong>

                                        <br />

                                        <small className="text-muted">
                                            {item.userId?.email}
                                        </small>

                                    </td>

                                    <td>

                                        {item.complaintTypeId?.name}

                                    </td>

                                    <td>

                                        {item.title}

                                    </td>

                                    <td>

                                        {item.description}

                                    </td>

                                    <td>

                                        <Badge
                                            bg={getBadge(item.status)}
                                            className="mb-2"
                                        >
                                            {item.status}
                                        </Badge>

                                        <Form.Select
                                            size="sm"
                                            value={item.status}
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    index,
                                                    e.target.value
                                                )
                                            }
                                        >

                                            <option>Pending</option>

                                            <option>In Progress</option>

                                            <option>Not Proceed</option>

                                            <option>Closed</option>

                                        </Form.Select>

                                    </td>

                                    <td>
                                                                              <Form.Control
                                            as="textarea"
                                            rows={3}
                                            placeholder="Write reply to the student..."
                                            value={item.adminReply || ""}
                                            onChange={(e) =>
                                                handleReplyChange(
                                                    index,
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </td>

                                    <td>

                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={() =>
                                                updateComplaint(item)
                                            }
                                        >
                                            Update Complaint
                                        </Button>

                                    </td>

                                </tr>

                            ))}

                            {complaints.length === 0 && (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="text-center text-muted py-4"
                                    >
                                        No Complaints Found
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </Table>

                </Card.Body>

            </Card>

        </div>

    );

};

export default Complaints;