import React, { useEffect, useState } from "react";
import axios from "axios";

import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Table from "react-bootstrap/Table";
import Badge from "react-bootstrap/Badge";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title
);

const DashboardHome = () => {

    const [users, setUsers] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [forum, setForum] = useState([]);

    useEffect(() => {

        getUsers();
        getComplaints();
        getForum();

    }, []);

    const getUsers = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/user/user"
            );

            if (res.data.user) {
                setUsers(res.data.user);
            }

        } catch (err) {

            console.log(err);

        }

    };

    const getComplaints = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/complaint/all"
            );

            if (res.data.complaints) {
                setComplaints(res.data.complaints);
            }

        } catch (err) {

            console.log(err);

        }

    };

    const getForum = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/forum/all"
            );

            if (res.data.forum) {
                setForum(res.data.forum);
            }

        } catch (err) {

            console.log(err);

        }

    };

    const totalUsers = users.length;
    const totalComplaints = complaints.length;

    const pending = complaints.filter(
        c => c.status === "Pending"
    ).length;

    const inProgress = complaints.filter(
        c => c.status === "In Progress"
    ).length;

    const closed = complaints.filter(
        c => c.status === "Closed"
    ).length;

    const notProceed = complaints.filter(
        c => c.status === "Not Proceed"
    ).length;
        const pieData = {
        labels: [
            "Pending",
            "In Progress",
            "Not Proceed",
            "Closed"
        ],
        datasets: [
            {
                data: [
                    pending,
                    inProgress,
                    notProceed,
                    closed
                ]
            }
        ]
    };

    const barData = {
        labels: [
            "Pending",
            "In Progress",
            "Not Proceed",
            "Closed"
        ],
        datasets: [
            {
                label: "Complaints",
                data: [
                    pending,
                    inProgress,
                    notProceed,
                    closed
                ]
            }
        ]
    };

    return (

        <div className="container-fluid">

            <h2 className="mb-4">
                Admin Dashboard
            </h2>

            <Card className="shadow border-0 mb-4">

                <Card.Body>

                    <h4>
                        Welcome Admin 👋
                    </h4>

                    <p className="text-muted mb-0">
                        Monitor complaints, users and discussions from one place.
                    </p>

                </Card.Body>

            </Card>

            <Row>

                <Col lg={3} md={6} className="mb-4">

                    <Card className="shadow text-center">

                        <Card.Body>

                            <h6>Total Users</h6>

                            <h2>{totalUsers}</h2>

                        </Card.Body>

                    </Card>

                </Col>

                <Col lg={3} md={6} className="mb-4">

                    <Card className="shadow text-center">

                        <Card.Body>

                            <h6>Total Complaints</h6>

                            <h2>{totalComplaints}</h2>

                        </Card.Body>

                    </Card>

                </Col>

                <Col lg={3} md={6} className="mb-4">

                    <Card className="shadow text-center">

                        <Card.Body>

                            <h6>Pending Complaints</h6>

                            <h2>{pending}</h2>

                        </Card.Body>

                    </Card>

                </Col>

                <Col lg={3} md={6} className="mb-4">

                    <Card className="shadow text-center">

                        <Card.Body>

                            <h6>Closed Complaints</h6>

                            <h2>{closed}</h2>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

            <Row className="mb-4">

                <Col lg={6} className="mb-4">

                    <Card className="shadow">

                        <Card.Header>

                            Complaint Status

                        </Card.Header>

                        <Card.Body>

                            <Pie data={pieData} />

                        </Card.Body>

                    </Card>

                </Col>

                <Col lg={6} className="mb-4">

                    <Card className="shadow">

                        <Card.Header>

                            Complaint Overview

                        </Card.Header>

                        <Card.Body>

                            <Bar data={barData} />

                        </Card.Body>

                    </Card>

                </Col>

            </Row>
                        <Card className="shadow mb-4">

                <Card.Header>

                    <h5 className="mb-0">
                        Recent Complaints
                    </h5>

                </Card.Header>

                <Card.Body>

                    <Table
                        bordered
                        hover
                        responsive
                    >

                        <thead>

                            <tr>

                                <th>#</th>

                                <th>User</th>

                                <th>Title</th>

                                <th>Status</th>

                                <th>Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                complaints
                                    .slice(0, 5)
                                    .map((item, index) => (

                                        <tr key={item._id}>

                                            <td>
                                                {index + 1}
                                            </td>

                                            <td>
                                                {item.userId?.name}
                                            </td>

                                            <td>
                                                {item.title}
                                            </td>

                                            <td>

                                                <Badge
                                                    bg={
                                                        item.status === "Pending"
                                                            ? "warning"
                                                            : item.status === "In Progress"
                                                            ? "info"
                                                            : item.status === "Closed"
                                                            ? "success"
                                                            : "danger"
                                                    }
                                                >

                                                    {item.status}

                                                </Badge>

                                            </td>

                                            <td>

                                                {new Date(
                                                    item.createdAt
                                                ).toLocaleDateString()}

                                            </td>

                                        </tr>

                                    ))

                            }

                        </tbody>

                    </Table>

                </Card.Body>

            </Card>
                        <Row>

                <Col lg={6} className="mb-4">

                    <Card className="shadow">

                        <Card.Header>

                            <h5 className="mb-0">
                                Recent Users
                            </h5>

                        </Card.Header>

                        <Card.Body>

                            <Table
                                bordered
                                hover
                                responsive
                            >

                                <thead>

                                    <tr>

                                        <th>#</th>

                                        <th>Name</th>

                                        <th>Email</th>

                                        <th>Status</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {
                                        users
                                            .slice(0, 5)
                                            .map((item, index) => (

                                                <tr key={item._id}>

                                                    <td>
                                                        {index + 1}
                                                    </td>

                                                    <td>
                                                        {item.name}
                                                    </td>

                                                    <td>
                                                        {item.email}
                                                    </td>

                                                    <td>

                                                        <Badge
                                                            bg={
                                                                item.status === "active"
                                                                    ? "success"
                                                                    : item.status === "inactive"
                                                                    ? "warning"
                                                                    : "danger"
                                                            }
                                                        >

                                                            {item.status}

                                                        </Badge>

                                                    </td>

                                                </tr>

                                            ))
                                    }

                                </tbody>

                            </Table>

                        </Card.Body>

                    </Card>

                </Col>

                <Col lg={6} className="mb-4">

                    <Card className="shadow">

                        <Card.Header>

                            <h5 className="mb-0">
                                Recent Discussion Posts
                            </h5>

                        </Card.Header>

                        <Card.Body>

                            <Table
                                bordered
                                hover
                                responsive
                            >

                                <thead>

                                    <tr>

                                        <th>#</th>

                                        <th>User</th>

                                        <th>Title</th>

                                        <th>Date</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {
                                        forum
                                            .slice(0, 5)
                                            .map((item, index) => (

                                                <tr key={item._id}>

                                                    <td>
                                                        {index + 1}
                                                    </td>

                                                    <td>
                                                        {item.userId?.name}
                                                    </td>

                                                    <td>
                                                        {item.title}
                                                    </td>

                                                    <td>

                                                        {new Date(
                                                            item.createdAt
                                                        ).toLocaleDateString()}

                                                    </td>

                                                </tr>

                                            ))
                                    }

                                </tbody>

                            </Table>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>
                    </div>

    );

};

export default DashboardHome;

