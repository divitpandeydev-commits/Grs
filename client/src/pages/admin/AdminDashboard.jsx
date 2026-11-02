import { Link, Outlet, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";
import { useState, useEffect } from "react";
import Dropdown from "react-bootstrap/Dropdown";

function AdminDashboard() {
  const navigate = useNavigate();


  const [time, setTime] = useState(new Date());

  const handleLogout = () => {

    localStorage.removeItem("adminId");
    localStorage.removeItem("adminName");
    localStorage.removeItem("token");

    navigate("/admin-login", { replace: true });

  };
  useEffect(() => {

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  return (

    <div className="container-fluid p-0">

      <div className="row g-0">

        {/* Sidebar Start */}

        <div className="col-md-2 sidebar">

          <div className="logo">

            <div className="text-center">

              <i className="bi bi-bank2 fs-1 text-primary"></i>

              <h4 className="mt-2">
                LNM University
              </h4>

              <p>Admin Panel</p>

            </div>

          </div>

          <ul className="menu">

            <p className="menu-title">MAIN</p>

            <li>
              <Link to="/admin">
                <i className="bi bi-speedometer2 me-2"></i>
                Dashboard
              </Link>
            </li>

            <p className="menu-title mt-4">
              MANAGEMENT
            </p>

            <li>
              <Link to="/admin/college">
                <i className="bi bi-building me-2"></i>
                College Management
              </Link>
            </li>

            <li>
              <Link to="/admin/session">
                <i className="bi bi-calendar-event me-2"></i>
                Session Management
              </Link>
            </li>

            <li>
              <Link to="/admin/complaint-type">
                <i className="bi bi-tags me-2"></i>
                Complaint Types
              </Link>
            </li>

            <li>

              <Dropdown>

                <Dropdown.Toggle
                  variant="link"
                  className="text-decoration-none text-white p-0 border-0 shadow-none"
                >
                  <i className="bi bi-file-earmark-text me-2"></i>
                  Complaint Management
                </Dropdown.Toggle>

                <Dropdown.Menu>

                  <Dropdown.Item
                    as={Link}
                    to="/admin/complaints"
                  >
                    All Complaints
                  </Dropdown.Item>

                  <Dropdown.Item disabled>
                    Pending
                  </Dropdown.Item>

                  <Dropdown.Item disabled>
                    In Progress
                  </Dropdown.Item>

                  <Dropdown.Item disabled>
                    Not Proceed
                  </Dropdown.Item>

                  <Dropdown.Item disabled>
                    Closed
                  </Dropdown.Item>

                </Dropdown.Menu>

              </Dropdown>

            </li>

            <p className="menu-title mt-4">
              USERS
            </p>

            <li>
              <Link to="/admin/users">
                <i className="bi bi-people me-2"></i>
                User Management
              </Link>
            </li>

            <li>
              <Link to="/admin/blocked-users">
                <i className="bi bi-slash-circle me-2"></i>
                Blocked Users
              </Link>
            </li>
            <p className="menu-title mt-4">
              COMMUNITY
            </p>

            <li>
              <Link to="/admin/forum">
                <i className="bi bi-chat-left-dots me-2"></i>
                Discussion Forum
              </Link>
            </li>

            <p className="menu-title mt-4">
              ACCOUNT
            </p>

            <li>
              <Link to="/admin/change-password">
                <i className="bi bi-key me-2"></i>
                Change Password
              </Link>
            </li>

            <li>
              <button
                className="btn btn-link text-white text-decoration-none p-0"
                onClick={handleLogout}
                style={{ border: "none" }}
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
              </button>
            </li>

          </ul>

        </div>

        {/* Sidebar End */}

        {/* Main Content Start */}

        <div className="col-md-10">

          <div className="topbar">

            <div className="d-flex align-items-center">

              <button className="btn btn-light shadow-sm me-3">

                <i className="bi bi-list fs-4"></i>

              </button>

              <div>

                <h4 className="mb-0">
                  Admin Panel
                </h4>

                <small className="text-secondary">
                  Dashboard
                </small>

              </div>

            </div>

            <div className="d-flex align-items-center">

              <div className="text-end me-4">

                <h5 className="mb-0">
                  {time.toLocaleTimeString()}
                </h5>

                <p className="mb-0">
                  {time.toDateString()}
                </p>

              </div>

              <div>

                <i className="bi bi-person-circle fs-2 text-primary"></i>

              </div>

            </div>

          </div>

          <div className="content">

            <Outlet />

          </div>

        </div>

        {/* Main Content End */}

      </div>

    </div>

  );

}

export default AdminDashboard;