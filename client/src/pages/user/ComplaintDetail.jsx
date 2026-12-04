import React from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";

// Complaint detail view (YuvaIntern Task 2).
// The complaint is passed through React Router location state from
// MyComplaint, because the backend has no single-complaint GET endpoint
// yet (see server/routes/complaintRoute.js). Opening this URL directly
// therefore shows a message instead of a broken page.
const ComplaintDetail = () => {
    const { id } = useParams();
    const location = useLocation();
    const complaint = location.state?.complaint;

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

    // Direct load (refresh, or a pasted link) with no complaint in state.
    if (!complaint) {
        return (
            <div className="container mt-4">
                <h3 className="mb-4">Complaint Details</h3>
                <Alert variant="warning">
                    No complaint was selected. Please open a complaint from
                    your complaints list so its details can be shown here.
                </Alert>
                <Link to="/user/my-complaints">
                    <Button variant="primary">Back to My Complaints</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <h3 className="mb-4">Complaint Details</h3>

            <Card className="shadow">
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">{complaint.title}</h5>
                    <Badge bg={getBadge(complaint.status)}>
                        {complaint.status}
                    </Badge>
                </Card.Header>

                <Card.Body>
                    <p>
                        <strong>Complaint ID : </strong>
                        {complaint._id || id}
                    </p>

                    <p>
                        <strong>Complaint Type : </strong>
                        {complaint.complaintTypeId?.name || "Not specified"}
                    </p>

                    <p>
                        <strong>Description : </strong>
                        {complaint.description}
                    </p>

                    <p>
                        <strong>Submitted On : </strong>
                        {complaint.createdAt
                            ? new Date(complaint.createdAt).toLocaleString()
                            : "Not available"}
                    </p>

                    <p>
                        <strong>Last Updated : </strong>
                        {complaint.updatedAt
                            ? new Date(complaint.updatedAt).toLocaleString()
                            : "Not available"}
                    </p>

                    <hr />

                    <h6>Admin Reply</h6>
                    <Alert
                        variant={complaint.adminReply ? "success" : "secondary"}
                    >
                        {complaint.adminReply
                            ? complaint.adminReply
                            : "No reply from admin yet."}
                    </Alert>

                    <Link to="/user/my-complaints">
                        <Button variant="secondary">
                            Back to My Complaints
                        </Button>
                    </Link>
                </Card.Body>
            </Card>
        </div>
    );
};

export default ComplaintDetail;
