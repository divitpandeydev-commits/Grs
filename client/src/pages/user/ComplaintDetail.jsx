import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import { api } from "../../api";

// Complaint detail view (YuvaIntern Task 2, wired to the API in Task 4).
//
// Data flow: the complaint is fetched from the back end with
// GET /api/complaint/:id (added in Week 3, server/routes/complaintRoute.js),
// so this page now works from a direct link or a refresh, not only when
// opened from the complaints list. A complaint passed through React
// Router location state from MyComplaint is shown immediately as a
// fast path and is then replaced by the fresh copy from the server.
//
// Failure states, all handled without crashing the page:
//   - loading: a spinner while the first fetch is in flight and there is
//     no complaint to show yet.
//   - not found (server answers 400 for a malformed id, 404 when no
//     complaint has that id): a message saying the complaint could not
//     be found, with a link back to the list.
//   - server unreachable (for example the back end is not running): the
//     copy from the list is still shown if there is one, with a warning
//     that it may not be the latest; otherwise a message saying the
//     server could not be reached.
const ComplaintDetail = () => {
    const { id } = useParams();
    const location = useLocation();

    const [complaint, setComplaint] = useState(
        location.state?.complaint || null
    );
    const [loading, setLoading] = useState(!location.state?.complaint);
    const [error, setError] = useState(null); // "not-found" | "unreachable" | null
    const [stale, setStale] = useState(false);

    useEffect(() => {
        let cancelled = false;

        const fetchComplaint = async () => {
            try {
                const res = await api.get(`/api/complaint/${id}`);

                if (!cancelled) {
                    setComplaint(res.data.complaint);
                    setError(null);
                    setStale(false);
                    setLoading(false);
                }
            } catch (err) {
                if (cancelled) {
                    return;
                }

                if (
                    err.response &&
                    (err.response.status === 404 ||
                        err.response.status === 400)
                ) {
                    // The server says this complaint does not exist (or
                    // the id is malformed). The server is authoritative
                    // here, so even a copy from the list is discarded.
                    setComplaint(null);
                    setError("not-found");
                } else if (complaint) {
                    // Server unreachable: keep showing the copy from the
                    // list, but say clearly that it may be out of date.
                    setStale(true);
                } else {
                    setError("unreachable");
                }

                setLoading(false);
            }
        };

        fetchComplaint();

        return () => {
            cancelled = true;
        };
        // Runs once per complaint id. `complaint` is read inside the
        // error branch only as the fast-path copy that was there when
        // the effect started, so it is intentionally not a dependency.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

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

    // Still waiting for the first fetch, with nothing to show yet.
    if (loading) {
        return (
            <div className="container mt-4">
                <h3 className="mb-4">Complaint Details</h3>
                <div className="d-flex align-items-center gap-2">
                    <Spinner animation="border" role="status" />
                    <span>Loading complaint…</span>
                </div>
            </div>
        );
    }

    // The server says this complaint does not exist.
    if (error === "not-found") {
        return (
            <div className="container mt-4">
                <h3 className="mb-4">Complaint Details</h3>
                <Alert variant="warning">
                    This complaint could not be found. The link may be
                    wrong, or the complaint may have been removed.
                </Alert>
                <Link to="/user/my-complaints">
                    <Button variant="primary">Back to My Complaints</Button>
                </Link>
            </div>
        );
    }

    // The server could not be reached and there is no copy to show.
    if (error === "unreachable" || !complaint) {
        return (
            <div className="container mt-4">
                <h3 className="mb-4">Complaint Details</h3>
                <Alert variant="danger">
                    Could not reach the server. Please check that the
                    back end is running and try again.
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

            {stale && (
                <Alert variant="warning">
                    Showing the copy from your complaints list — the
                    server could not be reached, so these details may not
                    be the latest.
                </Alert>
            )}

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
