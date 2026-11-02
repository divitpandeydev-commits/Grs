import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import axios from "axios";

const UserManagement = () => {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        fetchUsers();

    }, []);

    const fetchUsers = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/user/user"
            );

            setUsers(res.data.user);

        } catch (err) {

            console.log(err);

        }

    };

    const blockUser = async (id) => {

        try {

            const res = await axios.put(
                `http://localhost:5000/api/user/block/${id}`
            );

            alert(res.data.msg);

            fetchUsers();

        } catch (err) {

            console.log(err);

        }

    };

    const unblockUser = async (id) => {

        try {

            const res = await axios.put(
                `http://localhost:5000/api/user/unblock/${id}`
            );

            alert(res.data.msg);

            fetchUsers();

        } catch (err) {

            console.log(err);

        }

    };

    const filteredUsers = users.filter((item) =>

        item.name.toLowerCase().includes(search.toLowerCase()) ||

        item.email.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <div className="container mt-4">

            <Card className="shadow">

                <Card.Header className="d-flex justify-content-between align-items-center">

                    <h4 className="mb-0">

                        User Management

                    </h4>

                    <Badge bg="primary">

                        {filteredUsers.length}

                    </Badge>

                </Card.Header>

                <Card.Body>

                    <div className="d-flex justify-content-end mb-3">

                        <Form.Control

                            type="text"

                            placeholder="Search by Name or Email"

                            value={search}

                            onChange={(e) => setSearch(e.target.value)}

                            style={{ width: "300px" }}

                        />

                    </div>

                    <Table
                        bordered
                        hover
                        responsive
                        className="align-middle"
                    >

                        <thead className="table-light">

                            <tr>

                                <th>#</th>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Mobile</th>

                                <th>College</th>

                                <th>Status</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredUsers.map((item, index) => (

                                <tr key={item._id}>

                                    <td>{index + 1}</td>

                                    <td>{item.name}</td>

                                    <td>{item.email}</td>

                                    <td>{item.mobile}</td>

                                    <td>

                                        {item.collegeId?.name}

                                    </td>

                                    <td>
                                                                              <Badge
                                            bg={
                                                item.status === "active"
                                                    ? "success"
                                                    : "danger"
                                            }
                                        >
                                            {item.status === "active"
                                                ? "Active"
                                                : "Inactive"}
                                        </Badge>

                                    </td>

                                    <td>

                                        {item.status === "active" ? (

                                            <Button
                                                variant="warning"
                                                size="sm"
                                                onClick={() =>
                                                    blockUser(item._id)
                                                }
                                            >
                                                Block
                                            </Button>

                                        ) : (

                                            <Button
                                                variant="success"
                                                size="sm"
                                                onClick={() =>
                                                    unblockUser(item._id)
                                                }
                                            >
                                                Unblock
                                            </Button>

                                        )}

                                    </td>

                                </tr>

                            ))}

                            {filteredUsers.length === 0 && (

                                <tr>

                                    <td
                                        colSpan="7"
                                        className="text-center text-muted py-4"
                                    >
                                        No Users Found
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

export default UserManagement;