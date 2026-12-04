// Shared status helpers for the GRS front end (YuvaIntern Week 5).
//
// getComplaintBadgeVariant was copied in two places — MyComplaint.jsx
// and ComplaintDetail.jsx — with the same switch in each. It now lives
// here once, so the list and the detail view can never drift apart,
// and so it can be unit-tested without a browser (see
// client/tests/status.test.js).

// Maps a complaint status to the react-bootstrap Badge colour used
// across the app. Unknown or missing statuses fall back to "secondary"
// instead of rendering an unstyled badge.
export function getComplaintBadgeVariant(status) {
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
}
