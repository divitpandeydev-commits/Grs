import { Link, Outlet } from "react-router-dom";
import "./UserDashboard.css";
import { useState, useEffect, useRef } from "react";

function UserDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  const userName = localStorage.getItem("userName") || "Student";

  const userId = localStorage.getItem("userId") || "Not Available";

  const [time, setTime] = useState(new Date());

  useEffect(() => {

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);

  }, []);
  

  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {

        setDropdownOpen(false);

      }

    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

    };

  }, []);


  const getGreeting = () => {

    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {

      return "Good Morning";

    }

    if (hour >= 12 && hour < 17) {

      return "Good Afternoon";

    }

    if (hour >= 17 && hour < 21) {

      return "Good Evening";

    }

    return "Good Night";

  };

  const logout = () => {

    localStorage.removeItem("userId");
    localStorage.removeItem("userName");

    window.location.href = "/user-login";

  };

  return (

    <div className="container-fluid p-0">

      <div className="row g-0">

        {/* Sidebar start */}

        <div
          className={`sidebar ${sidebarOpen ? "col-md-2" : "col-md-1"}`}
        >

          <div className="logo">

            <div className="text-center">

              <i className="bi bi-mortarboard-fill fs-1 text-primary"></i>

              <h4 className="mt-2">
                LNM University
              </h4>

              <p>Student Portal</p>

            </div>

          </div>

          <ul
            className="menu"
            style={{
              display: sidebarOpen ? "block" : "none"
            }}
          >

            <p className="menu-title">MAIN</p>

            <li>
              <Link to="/user">
                <i className="bi bi-speedometer2 me-2"></i>
                Dashboard
              </Link>
            </li>

            <p className="menu-title mt-4">COMPLAINTS</p>

            <li>
              <Link to="/user/add-complaint">
                <i className="bi bi-plus-circle me-2"></i>
                Add Complaint
              </Link>
            </li>

            <li>
              <Link to="/user/my-complaints">
                <i className="bi bi-card-list me-2"></i>
                My Complaints
              </Link>
            </li>

            <li>
              <Link to="/user/pending">
                <i className="bi bi-clock-history me-2"></i>
                Pending
              </Link>
            </li>

            <li>
              <Link to="/user/closed">
                <i className="bi bi-check-circle me-2"></i>
                Closed
              </Link>
            </li>

            <p className="menu-title mt-4">COMMUNITY</p>

            <li>
              <Link to="/user/forum">
                <i className="bi bi-chat-left-dots me-2"></i>
                Discussion Forum
              </Link>
            </li>

            <p className="menu-title mt-4">ACCOUNT</p>

            <li>
              <Link to="/user/update-profile">
                <i className="bi bi-person-badge me-2"></i>
                Update Profile
              </Link>
            </li>

            <li>
              <Link to="/user/change-password">
                <i className="bi bi-key me-2"></i>
                Change Password
              </Link>
            </li>

            <li>
              <Link to="/" onClick={logout}>
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
              </Link>
            </li>

          </ul>

        </div>
        {/* Sidebar end */}

        {/* Main start */}

        <div
          className={sidebarOpen ? "col-md-10" : "col-md-11"}
        >

          <div className="topbar">

            <div className="d-flex align-items-center">

              <button
                className="btn btn-light shadow-sm me-3"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <i className="bi bi-list fs-4"></i>
              </button>

              <div>

                <h4 className="mb-0">

                  {getGreeting()}, {userName} 👋

                </h4>

              </div>

            </div>

            <div className="d-flex align-items-center">

              <div className="text-end me-4">

                <h5 className="mb-0">
                  {time.toLocaleTimeString()}
                </h5>

              </div>

              <div
                className="position-relative"
                ref={dropdownRef}
              >

                <i
                  className="bi bi-person-circle fs-2 text-primary"
                  style={{
                    cursor: "pointer"
                  }}
                  onClick={() =>
                    setDropdownOpen(!dropdownOpen)
                  }
                ></i>

                {

                  dropdownOpen && (

                    <div
                      className="card shadow position-absolute"
                      style={{
                        right: 0,
                        top: "55px",
                        width: "250px",
                        zIndex: 1000
                      }}
                    >

                      <div className="card-body">

                        <h6 className="fw-bold mb-1">

                          {userName}

                        </h6>

                        <small className="text-muted">

                          User ID

                        </small>

                        <p
                          style={{
                            fontSize: "12px",
                            wordBreak: "break-all"
                          }}
                        >

                          {userId}

                        </p>

                        <hr />

                        <button
                          className="btn btn-outline-danger w-100"
                          onClick={logout}
                        >

                          Logout

                        </button>

                      </div>

                    </div>

                  )

                }

              </div>

            </div>

          </div>

          <div className="content">
            <Outlet />
          </div>

        </div>
        {/* Main end */}

      </div>

    </div>

  );
}

export default UserDashboard;