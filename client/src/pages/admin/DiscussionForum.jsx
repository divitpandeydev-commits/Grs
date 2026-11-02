
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// import Card from "react-bootstrap/Card";
// import Row from "react-bootstrap/Row";
// import Col from "react-bootstrap/Col";
// import Table from "react-bootstrap/Table";
// import Badge from "react-bootstrap/Badge";

// import {
//     Chart as ChartJS,
//     ArcElement,
//     Tooltip,
//     Legend,
//     CategoryScale,
//     LinearScale,
//     BarElement,
//     Title
// } from "chart.js";

// import { Pie, Bar } from "react-chartjs-2";

// import {
//     FaUsers,
//     FaClipboardList,
//     FaHourglassHalf,
//     FaCheckCircle,
//     FaCalendarAlt
// } from "react-icons/fa";

// ChartJS.register(
//     ArcElement,
//     Tooltip,
//     Legend,
//     CategoryScale,
//     LinearScale,
//     BarElement,
//     Title
// );

// const DashboardHome = () => {

//     const [users, setUsers] = useState([]);
//     const [complaints, setComplaints] = useState([]);
//     const [forum, setForum] = useState([]);

//     useEffect(() => {

//         getUsers();
//         getComplaints();
//         getForum();

//     }, []);

//     const getUsers = async () => {

//         try {

//             const res = await axios.get(
//                 "http://localhost:5000/api/user/user"
//             );

//             if (res.data.user) {

//                 setUsers(res.data.user);

//             }

//         } catch (err) {

//             console.log(err);

//         }

//     };

//     const getComplaints = async () => {

//         try {

//             const res = await axios.get(
//                 "http://localhost:5000/api/complaint/all"
//             );

//             if (res.data.complaints) {

//                 setComplaints(res.data.complaints);

//             }

//         } catch (err) {

//             console.log(err);

//         }

//     };

//     const getForum = async () => {

//         try {

//             const res = await axios.get(
//                 "http://localhost:5000/api/forum/all"
//             );

//             if (res.data.forum) {

//                 setForum(res.data.forum);

//             }

//         } catch (err) {

//             console.log(err);

//         }

//     };

//     const totalUsers = users.length;
//     const totalComplaints = complaints.length;

//     const pending = complaints.filter(
//         c => c.status === "Pending"
//     ).length;

//     const inProgress = complaints.filter(
//         c => c.status === "In Progress"
//     ).length;

//     const closed = complaints.filter(
//         c => c.status === "Closed"
//     ).length;

//     const notProceed = complaints.filter(
//         c => c.status === "Not Proceed"
//     ).length;

//     const pieData = {

//         labels: [

//             "Pending",
//             "In Progress",
//             "Not Proceed",
//             "Closed"

//         ],

//         datasets: [

//             {

//                 data: [

//                     pending,
//                     inProgress,
//                     notProceed,
//                     closed

//                 ],

//                 backgroundColor: [

//                     "#ffc107",
//                     "#0dcaf0",
//                     "#dc3545",
//                     "#198754"

//                 ],

//                 borderWidth: 2

//             }

//         ]

//     };

//     const barData = {

//         labels: [

//             "Pending",
//             "In Progress",
//             "Not Proceed",
//             "Closed"

//         ],

//         datasets: [

//             {

//                 label: "Complaints",

//                 data: [

//                     pending,
//                     inProgress,
//                     notProceed,
//                     closed

//                 ],

//                 backgroundColor: [

//                     "#ffc107",
//                     "#0dcaf0",
//                     "#dc3545",
//                     "#198754"

//                 ]

//             }

//         ]

//     };

//     return (

//         <div className="container-fluid p-4">
//                       <Card
//                 className="shadow-lg border-0 rounded-4 mb-4 text-white"
//                 style={{
//                     background:
//                         "linear-gradient(135deg,#0d6efd,#6610f2,#20c997)"
//                 }}
//             >

//                 <Card.Body>

//                     <Row className="align-items-center">

//                         <Col md={8}>

//                             <h2 className="fw-bold">
//                                 Welcome Admin 👋
//                             </h2>

//                             <h5>
//                                 College Grievance Redressal Dashboard
//                             </h5>

//                             <p className="mb-0">
//                                 Monitor complaints, users and discussions from one place.
//                             </p>

//                         </Col>

//                         <Col
//                             md={4}
//                             className="text-md-end mt-3 mt-md-0"
//                         >

//                             <FaCalendarAlt size={45} />

//                             <h6 className="mt-3">
//                                 {new Date().toLocaleDateString()}
//                             </h6>

//                             <small>
//                                 {new Date().toLocaleTimeString()}
//                             </small>

//                         </Col>

//                     </Row>

//                 </Card.Body>

//             </Card>

//             <Row>

//                 <Col lg={3} md={6} className="mb-4">

//                     <Card
//                         className="shadow-lg rounded-4 border-0 text-white"
//                         style={{
//                             background:
//                                 "linear-gradient(135deg,#0d6efd,#4dabf7)"
//                         }}
//                     >

//                         <Card.Body className="d-flex justify-content-between align-items-center">

//                             <div>

//                                 <h6>Total Users</h6>

//                                 <h2>{totalUsers}</h2>

//                             </div>

//                             <FaUsers size={45} />

//                         </Card.Body>

//                     </Card>

//                 </Col>

//                 <Col lg={3} md={6} className="mb-4">

//                     <Card
//                         className="shadow-lg rounded-4 border-0 text-white"
//                         style={{
//                             background:
//                                 "linear-gradient(135deg,#198754,#20c997)"
//                         }}
//                     >

//                         <Card.Body className="d-flex justify-content-between align-items-center">

//                             <div>

//                                 <h6>Total Complaints</h6>

//                                 <h2>{totalComplaints}</h2>

//                             </div>

//                             <FaClipboardList size={45} />

//                         </Card.Body>

//                     </Card>

//                 </Col>

//                 <Col lg={3} md={6} className="mb-4">

//                     <Card
//                         className="shadow-lg rounded-4 border-0 text-dark"
//                         style={{
//                             background:
//                                 "linear-gradient(135deg,#ffc107,#ffda6a)"
//                         }}
//                     >

//                         <Card.Body className="d-flex justify-content-between align-items-center">

//                             <div>

//                                 <h6>Pending</h6>

//                                 <h2>{pending}</h2>

//                             </div>

//                             <FaHourglassHalf size={45} />

//                         </Card.Body>

//                     </Card>

//                 </Col>

//                 <Col lg={3} md={6} className="mb-4">

//                     <Card
//                         className="shadow-lg rounded-4 border-0 text-white"
//                         style={{
//                             background:
//                                 "linear-gradient(135deg,#198754,#157347)"
//                         }}
//                     >

//                         <Card.Body className="d-flex justify-content-between align-items-center">

//                             <div>

//                                 <h6>Closed</h6>

//                                 <h2>{closed}</h2>

//                             </div>

//                             <FaCheckCircle size={45} />

//                         </Card.Body>

//                     </Card>

//                 </Col>

//             </Row>
//                         <Row className="mb-4">

//                 <Col lg={5} className="mb-4">

//                     <Card className="shadow-lg border-0 rounded-4">

//                         <Card.Header className="bg-white border-0">

//                             <h5 className="fw-bold mb-0">
//                                 Complaint Status
//                             </h5>

//                         </Card.Header>

//                         <Card.Body>

//                             <div
//                                 style={{
//                                     width: "260px",
//                                     height: "260px",
//                                     margin: "auto"
//                                 }}
//                             >

//                                 <Pie
//                                     data={pieData}
//                                     options={{
//                                         responsive: true,
//                                         maintainAspectRatio: false,
//                                         plugins: {
//                                             legend: {
//                                                 position: "bottom"
//                                             }
//                                         }
//                                     }}
//                                 />

//                             </div>

//                         </Card.Body>

//                     </Card>

//                 </Col>

//                 <Col lg={7} className="mb-4">

//                     <Card className="shadow-lg border-0 rounded-4">

//                         <Card.Header className="bg-white border-0">

//                             <h5 className="fw-bold mb-0">
//                                 Complaint Overview
//                             </h5>

//                         </Card.Header>

//                         <Card.Body>

//                             <Bar
//                                 data={barData}
//                                 options={{
//                                     responsive: true,
//                                     plugins: {
//                                         legend: {
//                                             display: false
//                                         }
//                                     },
//                                     scales: {
//                                         y: {
//                                             beginAtZero: true
//                                         }
//                                     }
//                                 }}
//                             />

//                         </Card.Body>

//                     </Card>

//                 </Col>

//             </Row>

//             <Card className="shadow-lg border-0 rounded-4 mb-4">

//                 <Card.Header className="bg-primary text-white">

//                     <h5 className="mb-0">
//                         Recent Complaints
//                     </h5>

//                 </Card.Header>

//                 <Card.Body>

//                     <Table
//                         striped
//                         bordered
//                         hover
//                         responsive
//                         className="align-middle"
//                     >

//                         <thead className="table-dark">

//                             <tr>

//                                 <th>#</th>

//                                 <th>User</th>

//                                 <th>Title</th>

//                                 <th>Status</th>

//                                 <th>Date</th>

//                             </tr>

//                         </thead>

//                         <tbody>

//                             {
//                                 complaints
//                                     .slice(0, 5)
//                                     .map((item, index) => (

//                                         <tr key={item._id}>

//                                             <td>
//                                                 {index + 1}
//                                             </td>

//                                             <td>
//                                                 {item.userId?.name}
//                                             </td>

//                                             <td>
//                                                 {item.title}
//                                             </td>

//                                             <td>

//                                                 <Badge
//                                                     bg={
//                                                         item.status === "Pending"
//                                                             ? "warning"
//                                                             : item.status === "In Progress"
//                                                             ? "info"
//                                                             : item.status === "Closed"
//                                                             ? "success"
//                                                             : "danger"
//                                                     }
//                                                 >

//                                                     {item.status}

//                                                 </Badge>

//                                             </td>

//                                             <td>

//                                                 {new Date(
//                                                     item.createdAt
//                                                 ).toLocaleDateString()}

//                                             </td>

//                                         </tr>

//                                     ))
//                             }

//                         </tbody>

//                     </Table>

//                 </Card.Body>

//             </Card>
//                         <Row>

//                 <Col lg={6} className="mb-4">

//                     <Card className="shadow-lg border-0 rounded-4">

//                         <Card.Header className="bg-success text-white">

//                             <h5 className="mb-0">
//                                 Recent Users
//                             </h5>

//                         </Card.Header>

//                         <Card.Body>

//                             <Table
//                                 striped
//                                 bordered
//                                 hover
//                                 responsive
//                                 className="align-middle"
//                             >

//                                 <thead className="table-dark">

//                                     <tr>

//                                         <th>#</th>

//                                         <th>Name</th>

//                                         <th>Email</th>

//                                         <th>Status</th>

//                                     </tr>

//                                 </thead>

//                                 <tbody>

//                                     {
//                                         users
//                                             .slice(0, 5)
//                                             .map((item, index) => (

//                                                 <tr key={item._id}>

//                                                     <td>
//                                                         {index + 1}
//                                                     </td>

//                                                     <td>
//                                                         {item.name}
//                                                     </td>

//                                                     <td>
//                                                         {item.email}
//                                                     </td>

//                                                     <td>

//                                                         <Badge
//                                                             bg={
//                                                                 item.status === "active"
//                                                                     ? "success"
//                                                                     : item.status === "inactive"
//                                                                     ? "warning"
//                                                                     : "danger"
//                                                             }
//                                                         >

//                                                             {item.status}

//                                                         </Badge>

//                                                     </td>

//                                                 </tr>

//                                             ))
//                                     }

//                                 </tbody>

//                             </Table>

//                         </Card.Body>

//                     </Card>

//                 </Col>

//                 <Col lg={6} className="mb-4">

//                     <Card className="shadow-lg border-0 rounded-4">

//                         <Card.Header className="bg-info text-white">

//                             <h5 className="mb-0">
//                                 Recent Discussion Posts
//                             </h5>

//                         </Card.Header>

//                         <Card.Body>

//                             <Table
//                                 striped
//                                 bordered
//                                 hover
//                                 responsive
//                                 className="align-middle"
//                             >

//                                 <thead className="table-dark">

//                                     <tr>

//                                         <th>#</th>

//                                         <th>User</th>

//                                         <th>Title</th>

//                                         <th>Date</th>

//                                     </tr>

//                                 </thead>

//                                 <tbody>

//                                     {
//                                         forum
//                                             .slice(0, 5)
//                                             .map((item, index) => (

//                                                 <tr key={item._id}>

//                                                     <td>
//                                                         {index + 1}
//                                                     </td>

//                                                     <td>
//                                                         {item.userId?.name}
//                                                     </td>

//                                                     <td>
//                                                         {item.title}
//                                                     </td>

//                                                     <td>

//                                                         {new Date(
//                                                             item.createdAt
//                                                         ).toLocaleDateString()}

//                                                     </td>

//                                                 </tr>

//                                             ))
//                                     }

//                                 </tbody>

//                             </Table>

//                         </Card.Body>

//                     </Card>

//                 </Col>

//             </Row>
//                     </div>

//     );

// };

// export default DashboardHome;



import React, { useEffect, useState } from "react";
import axios from "axios";

import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";

const DiscussionForum = () => {

    const [forum, setForum] = useState([]);

    const [reply, setReply] = useState({});

    useEffect(() => {

        fetchForum();

    }, []);

    const fetchForum = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/forum/all"
            );

            if (res.data.success) {

                setForum(res.data.forum);

            }

        } catch (err) {

            console.log(err);

        }

    };

    const sendReply = async (id) => {

        try {

            const res = await axios.put(

                `http://localhost:5000/api/forum/reply/${id}`,

                {
                    reply: reply[id]
                }

            );

            alert(res.data.msg);

            setReply({
                ...reply,
                [id]: ""
            });

            fetchForum();

        } catch (err) {

            console.log(err);

        }

    };

    const deleteDiscussion = async (id) => {

        if (!window.confirm("Delete this discussion?")) {
            return;
        }

        try {

            const res = await axios.delete(

                `http://localhost:5000/api/forum/delete/${id}`

            );

            alert(res.data.msg);

            fetchForum();

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="container mt-4">

            <h3 className="mb-4">
                Discussion Forum Management
            </h3>

            <Row>
                                {
                    forum.map((item) => (

                        <Col
                            md={12}
                            className="mb-4"
                            key={item._id}
                        >

                            <Card className="shadow-lg border-0">

                                <Card.Header className="bg-primary text-white">

                                    <div className="d-flex justify-content-between align-items-center">

                                        <div>

                                            <h5 className="mb-1">

                                                {item.title}

                                            </h5>

                                            <small>

                                                Posted :
                                                {
                                                    new Date(
                                                        item.createdAt
                                                    ).toLocaleString()
                                                }

                                            </small>

                                        </div>

                                        <Badge bg="light" text="dark">

                                            Discussion

                                        </Badge>

                                    </div>

                                </Card.Header>

                                <Card.Body>

                                    <Row>

                                        <Col md={6}>

                                            <p>

                                                <strong>
                                                    User Name :
                                                </strong>

                                                {" "}

                                                {item.userId?.name}

                                            </p>

                                        </Col>

                                        <Col md={6}>

                                            <p>

                                                <strong>
                                                    User ID :
                                                </strong>

                                                {" "}

                                                {item.userId?._id}

                                            </p>

                                        </Col>

                                    </Row>

                                    <Row>

                                        <Col md={12}>

                                            <p>

                                                <strong>
                                                    Email :
                                                </strong>

                                                {" "}

                                                {item.userId?.email}

                                            </p>

                                        </Col>

                                    </Row>

                                    <hr />

                                    <h6 className="fw-bold">
                                        Question
                                    </h6>

                                    <Card.Text>

                                        {item.message}

                                    </Card.Text>

                                    <hr />

                                    <h6 className="text-success">

                                        Current Reply

                                    </h6>

                                    {
                                        item.reply ?

                                            <div className="alert alert-success">

                                                {item.reply}

                                            </div>

                                            :

                                            <div className="alert alert-warning">

                                                No Reply Yet

                                            </div>
                                    }
                                                                        <Form.Group className="mt-4">

                                        <Form.Label className="fw-bold">
                                            Write Reply
                                        </Form.Label>

                                        <Form.Control
                                            as="textarea"
                                            rows={4}
                                            placeholder="Write your reply here..."
                                            value={reply[item._id] || ""}
                                            onChange={(e) =>
                                                setReply({
                                                    ...reply,
                                                    [item._id]: e.target.value
                                                })
                                            }
                                        />

                                    </Form.Group>

                                    <div className="mt-3 d-flex gap-2">

                                        <Button
                                            variant="success"
                                            onClick={() =>
                                                sendReply(item._id)
                                            }
                                        >
                                            {item.reply
                                                ? "Update Reply"
                                                : "Reply"}
                                        </Button>

                                        <Button
                                            variant="danger"
                                            onClick={() =>
                                                deleteDiscussion(item._id)
                                            }
                                        >
                                            Delete Discussion
                                        </Button>

                                    </div>

                                </Card.Body>

                            </Card>

                        </Col>

                    ))
                }
                            </Row>

            {
                forum.length === 0 && (

                    <Card className="shadow border-0">

                        <Card.Body className="text-center py-5">

                            <h4 className="text-muted">

                                No Discussions Found

                            </h4>

                            <p className="text-secondary mb-0">

                                There are no discussion posts available.

                            </p>

                        </Card.Body>

                    </Card>

                )
            }

        </div>

    );

};

export default DiscussionForum;