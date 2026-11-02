// import { Link } from "react-router-dom";
// import logo from "../assets/logo.png";
// import admin from "../assets/admin.png";
// import register from "../assets/register.png";
// import user from "../assets/user.png";

// function Home() {
//   return (
//     <div className="container-fluid bg-light min-vh-100">

//       <div className="text-center pt-4">
//         <img src={logo} alt="" width="180" />

//         <h2 className="text-primary mt-3">
//           Lalit Narayan Mithila University Darbhanga Bihar
//         </h2>

//         <h4>Grievance Redressal Portal</h4>
//       </div>

//       <div className="row mt-5 px-4">

//         <div className="col-md-4">
//           <Link
//             to="/admin-login"
//             className="text-decoration-none"
//           >
//             <div className="card box p-4 ">
//               <div className="d-flex align-items-center">
//                 <img src={admin} width="100" />
//                 <div className="ms-4">
//                   <h4>Admin Login</h4>
//                   <p>For Admin Login</p>
//                 </div>
//               </div>
//             </div>
//           </Link>
//         </div>

//         <div className="col-md-4">
//           <Link
//             to="/user-register"
//             className="text-decoration-none"
//           >
//             <div className="card box p-4">
//               <div className="d-flex align-items-center">
//                 <img src={register} width="100" />
//                 <div className="ms-4">
//                   <h4>User Registration</h4>
//                   <p>For User Registration</p>
//                 </div>
//               </div>
//             </div>
//           </Link>
//         </div>

//         <div className="col-md-4">
//           <Link
//             to="/user-login"
//             className="text-decoration-none"
//           >
//             <div className="card box  p-4">
//               <div className="d-flex align-items-center">
//                 <img src={user} width="100" />
//                 <div className="ms-4">
//                   <h4>User Login</h4>
//                   <p>For User Login</p>
//                 </div>
//               </div>
//             </div>
//           </Link>
//         </div>
        

//         <div>

//         </div>

//       </div>
      

//     </div>
//   );
// }

// export default Home;

import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import admin from "../assets/admin.png";
import register from "../assets/register.png";
import user from "../assets/user.png";

function Home() {
  return (
    <div className="container-fluid bg-light min-vh-100 d-flex flex-column">

      {/* Header */}
      <div className="text-center pt-4">
        <img src={logo} alt="" width="180" />

        <h2 className="text-primary mt-3">
          Lalit Narayan Mithila University Darbhanga Bihar
        </h2>

        <h4>Grievance Redressal Portal</h4>
      </div>

      {/* Cards */}
      <div className="row mt-5 px-4 flex-grow-1">

        <div className="col-md-4 mb-4">
          <Link
            to="/admin-login"
            className="text-decoration-none"
          >
            <div className="card box p-4">
              <div className="d-flex align-items-center">
                <img src={admin} alt="Admin" width="100" />
                <div className="ms-4">
                  <h4>Admin Login</h4>
                  <p>For Admin Login</p>
                </div>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-4 mb-4">
          <Link
            to="/user-register"
            className="text-decoration-none"
          >
            <div className="card box p-4">
              <div className="d-flex align-items-center">
                <img src={register} alt="Register" width="100" />
                <div className="ms-4">
                  <h4>User Registration</h4>
                  <p>For User Registration</p>
                </div>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-4 mb-4">
          <Link
            to="/user-login"
            className="text-decoration-none"
          >
            <div className="card box p-4">
              <div className="d-flex align-items-center">
                <img src={user} alt="User" width="100" />
                <div className="ms-4">
                  <h4>User Login</h4>
                  <p>For User Login</p>
                </div>
              </div>
            </div>
          </Link>
        </div>

      </div>

      {/* Footer */}
      <footer
        className="text-center text-white py-2 mt-auto"
        style={{ backgroundColor: "#0d6efd" }}
      >
        <h5 className="mb-0 fw-normal">
          All right reserved © 2026-27 Designed and Developed by Divit
          Pandey
        </h5>
      </footer>

    </div>
  );
}

export default Home;