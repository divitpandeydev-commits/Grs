// import { Link } from "react-router-dom";
// import logo from "../assets/logo.png";
// import { useState } from "react";
// import axios from 'axios'
// import { useNavigate } from "react-router-dom";

// function AdminLogin() { 
//   const[data,setData]= useState({
//     email:'',
//     password:''
//   })
//   const Navigate = useNavigate()
//   const handlechange =(e)=>{
//     setData(()=>({...data,[e.target.name]:e.target.value}))
//   }
//   console.log(data);
  

//   const handleSubmit = async(e)=>{
//     e.preventDefault();
//     const res = await axios.post('http://localhost:5000/api/admin/login',data)
//     // console.log(res);
//     if(res.data.msg=="success"){
//       window.alert("Login Successfully")
//       localStorage.setItem("adminId",res.data.adminId)
//       localStorage.setItem("token",res.data.token)
//       localStorage.setItem("adminId",res.data.name)
//       Navigate('/admin')
      
//     }else{
//       window.alert(res.data.msg)
//     }
    
//   }

//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div
//       className="container-fluid min-vh-100 d-flex justify-content-center align-items-center"
//       style={{
//         background:
//           "linear-gradient(135deg,#10193f,#1f2667,#2d1d78)"
//       }}
//     >
//       <div
//         className="card border-0 shadow-lg"
//         style={{
//           width: "420px",
//           borderRadius: "20px",
//           overflow: "hidden"
//         }}
//       >

//         {/* Header */}

//         <div
//           className="text-center text-white py-5"
//           style={{
//             background:
//               "linear-gradient(to right,#29235c,#5b21b6)"
//           }}
//         >

//           <img
//             src={logo}
//             width="70"
//             alt=""
//             className="mb-3"
//           />

//           <h3 className="fw-bold">
//             Admin Portal
//           </h3>

//           <p className="mb-0">
//             LNM University Grievance Redressal System
//           </p>

//         </div>

//         {/* Body */}

//         <div className="card-body p-4">

//           <div className="text-center mb-4">

//             <span className="badge bg-light text-primary border px-3 py-2">
//                 🔒 Restricted Access
//             </span>

//           </div>
//           <form  method="POST" onSubmit={handleSubmit}>
//           <label className="form-label">
//             Admin Email
//           </label>

//           <input
//             type="email"
//             className="form-control mb-3"
//             placeholder="admin@university.edu"
//             onChange={handlechange}
//             name='email'
//           />

//           <label className="form-label">
//             Password
//           </label>

//           <div className="input-group mb-4">

//             <input
//               type={showPassword ? "text" : "password"}
//               className="form-control"
//               placeholder="Enter admin password"
//               name='password'
//               onChange={handlechange}

//             />

//             <button
//               className="btn btn-outline-secondary"
//               onClick={() =>
//                 setShowPassword(!showPassword)
//               }
//             >
//               👁
//             </button>

//           </div>

//           <button
//             className="btn w-100 text-white fw-bold"
//             onsubmit={handleSubmit}
//             style={{
//               background:
//                 "linear-gradient(to right,#4f46e5,#7c3aed)"
//             }}
//           >
//             Sign In as Admin
//           </button>
// </form>
//           <div className="text-center mt-3">

//             <Link
//               to="/"
//               className="text-decoration-none"
//             >
//               ← Back to Home
//             </Link>

//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }

// export default AdminLogin;


import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useState } from "react";
import axios from "axios";

function AdminLogin() {

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handlechange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        data
      );

      if (res.data.msg === "success") {

        window.alert("Login Successfully");

        // Save admin details correctly
        localStorage.setItem("adminId", res.data.adminId);
        localStorage.setItem("adminName", res.data.name);
        localStorage.setItem("token", res.data.token);

        navigate("/admin");

      } else {

        window.alert(res.data.msg);

      }

    } catch (err) {

      console.log(err);
      window.alert("Server Error");

    }
  };

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className="container-fluid min-vh-100 d-flex justify-content-center align-items-center"
      style={{
        background:
          "linear-gradient(135deg,#10193f,#1f2667,#2d1d78)"
      }}
    >
      <div
        className="card border-0 shadow-lg"
        style={{
          width: "420px",
          borderRadius: "20px",
          overflow: "hidden"
        }}
      >
                {/* Header */}

        <div
          className="text-center text-white py-5"
          style={{
            background: "linear-gradient(to right,#29235c,#5b21b6)",
          }}
        >
          <img
            src={logo}
            width="70"
            alt="Logo"
            className="mb-3"
          />

          <h3 className="fw-bold">
            Admin Portal
          </h3>

          <p className="mb-0">
            LNM University Grievance Redressal System
          </p>
        </div>

        {/* Body */}

        <div className="card-body p-4">

          <div className="text-center mb-4">
            <span className="badge bg-light text-primary border px-3 py-2">
              🔒 Restricted Access
            </span>
          </div>

          <form onSubmit={handleSubmit}>

            <label className="form-label">
              Admin Email
            </label>

            <input
              type="email"
              className="form-control mb-3"
              placeholder="admin@university.edu"
              name="email"
              value={data.email}
              onChange={handlechange}
              required
            />

            <label className="form-label">
              Password
            </label>

            <div className="input-group mb-4">

              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Enter admin password"
                name="password"
                value={data.password}
                onChange={handlechange}
                required
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                👁
              </button>

            </div>

            <button
              type="submit"
              className="btn w-100 text-white fw-bold"
              style={{
                background:
                  "linear-gradient(to right,#4f46e5,#7c3aed)",
              }}
            >
              Sign In as Admin
            </button>

          </form>

          <div className="text-center mt-3">

            <Link
              to="/"
              className="text-decoration-none"
            >
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>

  );
}

export default AdminLogin;