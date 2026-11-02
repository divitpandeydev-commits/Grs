
// // import React, { useEffect, useState } from "react";
// // import axios from "axios";

// // import Card from "react-bootstrap/Card";
// // import Row from "react-bootstrap/Row";
// // import Col from "react-bootstrap/Col";

// // import {
// //     Chart as ChartJS,
// //     CategoryScale,
// //     LinearScale,
// //     BarElement,
// //     Title,
// //     Tooltip,
// //     Legend
// // } from "chart.js";

// // import { Bar } from "react-chartjs-2";

// // import {
// //     FaClipboardList,
// //     FaHourglassHalf,
// //     FaSpinner,
// //     FaCheckCircle
// // } from "react-icons/fa";

// // ChartJS.register(
// //     CategoryScale,
// //     LinearScale,
// //     BarElement,
// //     Title,
// //     Tooltip,
// //     Legend
// // );

// // const UserDashboardHome = () => {

// //     const [complaints, setComplaints] = useState([]);

// //     useEffect(() => {

// //         getMyComplaints();

// //     }, []);

// //     const getMyComplaints = async () => {

// //         try {

// //             const id = localStorage.getItem("userid");

// //             const res = await axios.get(
// //                 `http://localhost:5000/api/complaint/user/${id}`
// //             );

// //             if (res.data.complaints) {

// //                 setComplaints(res.data.complaints);

// //             }

// //         } catch (err) {

// //             console.log(err);

// //         }

// //     };

// //     const totalComplaints = complaints.length;

// //     const pending = complaints.filter(
// //         item => item.status === "Pending"
// //     ).length;

// //     const inProgress = complaints.filter(
// //         item => item.status === "In Progress"
// //     ).length;

// //     const closed = complaints.filter(
// //         item => item.status === "Closed"
// //     ).length;

// //     const notProceed = complaints.filter(
// //         item => item.status === "Not Proceed"
// //     ).length;

// //     const barData = {

// //         labels: [

// //             "Pending",
// //             "In Progress",
// //             "Not Proceed",
// //             "Closed"

// //         ],

// //         datasets: [

// //             {

// //                 label: "My Complaints",

// //                 data: [

// //                     pending,
// //                     inProgress,
// //                     notProceed,
// //                     closed

// //                 ],

// //                 backgroundColor: [

// //                     "#ffc107",
// //                     "#0dcaf0",
// //                     "#dc3545",
// //                     "#198754"

// //                 ]

// //             }

// //         ]

// //     };

// //     return (

// //         <div className="container-fluid p-4">
// //                         <Card
// //                 className="shadow-lg border-0 rounded-4 mb-4 text-white"
// //                 style={{
// //                     background:
// //                         "linear-gradient(135deg,#0d6efd,#6610f2,#20c997)"
// //                 }}
// //             >

// //                 <Card.Body>

// //                     <h2 className="fw-bold">
// //                         Welcome User 👋
// //                     </h2>

// //                     <p className="mb-0">
// //                         Track your complaints and monitor their status from one place.
// //                     </p>

// //                 </Card.Body>

// //             </Card>

// //             <Row>

// //                 <Col lg={3} md={6} className="mb-4">

// //                     <Card
// //                         className="shadow-lg rounded-4 border-0 text-white"
// //                         style={{
// //                             background:
// //                                 "linear-gradient(135deg,#0d6efd,#4dabf7)"
// //                         }}
// //                     >

// //                         <Card.Body className="d-flex justify-content-between align-items-center">

// //                             <div>

// //                                 <h6>My Complaints</h6>

// //                                 <h2>{totalComplaints}</h2>

// //                             </div>

// //                             <FaClipboardList size={45} />

// //                         </Card.Body>

// //                     </Card>

// //                 </Col>

// //                 <Col lg={3} md={6} className="mb-4">

// //                     <Card
// //                         className="shadow-lg rounded-4 border-0 text-dark"
// //                         style={{
// //                             background:
// //                                 "linear-gradient(135deg,#ffc107,#ffda6a)"
// //                         }}
// //                     >

// //                         <Card.Body className="d-flex justify-content-between align-items-center">

// //                             <div>

// //                                 <h6>Pending</h6>

// //                                 <h2>{pending}</h2>

// //                             </div>

// //                             <FaHourglassHalf size={45} />

// //                         </Card.Body>

// //                     </Card>

// //                 </Col>

// //                 <Col lg={3} md={6} className="mb-4">

// //                     <Card
// //                         className="shadow-lg rounded-4 border-0 text-white"
// //                         style={{
// //                             background:
// //                                 "linear-gradient(135deg,#0dcaf0,#3dd5f3)"
// //                         }}
// //                     >

// //                         <Card.Body className="d-flex justify-content-between align-items-center">

// //                             <div>

// //                                 <h6>In Progress</h6>

// //                                 <h2>{inProgress}</h2>

// //                             </div>

// //                             <FaSpinner size={45} />

// //                         </Card.Body>

// //                     </Card>

// //                 </Col>

// //                 <Col lg={3} md={6} className="mb-4">

// //                     <Card
// //                         className="shadow-lg rounded-4 border-0 text-white"
// //                         style={{
// //                             background:
// //                                 "linear-gradient(135deg,#198754,#20c997)"
// //                         }}
// //                     >

// //                         <Card.Body className="d-flex justify-content-between align-items-center">

// //                             <div>

// //                                 <h6>Closed</h6>

// //                                 <h2>{closed}</h2>

// //                             </div>

// //                             <FaCheckCircle size={45} />

// //                         </Card.Body>

// //                     </Card>

// //                 </Col>

// //             </Row>
// //                         <Row className="mb-4">

// //                 <Col lg={12}>

// //                     <Card className="shadow-lg border-0 rounded-4">

// //                         <Card.Header className="bg-primary text-white">

// //                             <h5 className="mb-0">
// //                                 My Complaint Status Overview
// //                             </h5>

// //                         </Card.Header>

// //                         <Card.Body>

// //                             <Bar
// //                                 data={barData}
// //                                 options={{
// //                                     responsive: true,

// //                                     plugins: {

// //                                         legend: {

// //                                             display: false

// //                                         },

// //                                         title: {

// //                                             display: false

// //                                         }

// //                                     },

// //                                     scales: {

// //                                         y: {

// //                                             beginAtZero: true,

// //                                             ticks: {

// //                                                 stepSize: 1

// //                                             }

// //                                         }

// //                                     }

// //                                 }}
// //                             />

// //                         </Card.Body>

// //                     </Card>

// //                 </Col>

// //             </Row>
// //                         <Card className="shadow-lg border-0 rounded-4">

// //                 <Card.Header className="bg-success text-white">

// //                     <h5 className="mb-0">
// //                         My Recent Complaints
// //                     </h5>

// //                 </Card.Header>

// //                 <Card.Body>

// //                     <Row>

// //                         <Col lg={12}>

// //                             <div className="table-responsive">

// //                                 <table className="table table-hover table-bordered align-middle">

// //                                     <thead className="table-dark">

// //                                         <tr>

// //                                             <th>#</th>

// //                                             <th>Complaint</th>

// //                                             <th>Status</th>

// //                                             <th>Date</th>

// //                                         </tr>

// //                                     </thead>

// //                                     <tbody>

// //                                         {

// //                                             complaints
// //                                                 .slice(0, 5)
// //                                                 .map((item, index) => (

// //                                                     <tr key={item._id}>

// //                                                         <td>

// //                                                             {index + 1}

// //                                                         </td>

// //                                                         <td>

// //                                                             {item.title}

// //                                                         </td>

// //                                                         <td>

// //                                                             <span
// //                                                                 className={
// //                                                                     item.status === "Pending"
// //                                                                         ? "badge bg-warning"
// //                                                                         : item.status === "In Progress"
// //                                                                             ? "badge bg-info"
// //                                                                             : item.status === "Closed"
// //                                                                                 ? "badge bg-success"
// //                                                                                 : "badge bg-danger"
// //                                                                 }
// //                                                             >

// //                                                                 {item.status}

// //                                                             </span>

// //                                                         </td>

// //                                                         <td>

// //                                                             {

// //                                                                 new Date(
// //                                                                     item.createdAt
// //                                                                 ).toLocaleDateString()

// //                                                             }

// //                                                         </td>

// //                                                     </tr>

// //                                                 ))

// //                                         }

// //                                     </tbody>

// //                                 </table>

// //                             </div>

// //                         </Col>

// //                     </Row>

// //                 </Card.Body>

// //             </Card>

// //         </div>

// //     );

// // };

// // export default UserDashboardHome;



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Row from "react-bootstrap/Row";
// import Col from "react-bootstrap/Col";
// import Card from "react-bootstrap/Card";

// import { Bar } from "react-chartjs-2";

// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";

// import {
//   FaClipboardList,
//   FaHourglassHalf,
//   FaSpinner,
//   FaCheckCircle,
// } from "react-icons/fa";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// );

// const UserDashboardHome = () => {
//   const [complaints, setComplaints] = useState([]);

//   const loadComplaints = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:8000/api/complaint/user/${localStorage.getItem(
//           "userid"
//         )}`
//       );

//       setComplaints(res.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     loadComplaints();
//   }, []);

//   const totalComplaints = complaints.length;

//   const pending = complaints.filter(
//     (item) => item.status === "Pending"
//   ).length;

//   const inProgress = complaints.filter(
//     (item) => item.status === "In Progress"
//   ).length;

//   const closed = complaints.filter(
//     (item) => item.status === "Closed"
//   ).length;

//   const notProceed = complaints.filter(
//     (item) => item.status === "Not Proceed"
//   ).length;

//   const barData = {
//     labels: [
//       "Pending",
//       "In Progress",
//       "Not Proceed",
//       "Closed",
//     ],

//     datasets: [
//       {
//         label: "Complaints",

//         data: [
//           pending,
//           inProgress,
//           notProceed,
//           closed,
//         ],

//         backgroundColor: [
//           "#ffc107",
//           "#0dcaf0",
//           "#dc3545",
//           "#198754",
//         ],

//         borderRadius: 10,
//       },
//     ],
//   };

//   return (
//     <div className="container-fluid p-4">
//               <Card
//         className="border-0 shadow-lg mb-4 text-white"
//         style={{
//           background: "linear-gradient(90deg,#0d6efd,#20c997)",
//           borderRadius: "20px",
//         }}
//       >
//         <Card.Body className="p-4">

//           <h2 className="fw-bold">
//             Welcome User 👋
//           </h2>

//           <p className="mb-0 fs-5">
//             Manage your complaints and track their status from your dashboard.
//           </p>

//         </Card.Body>
//       </Card>

//       <Row className="g-4 mb-4">

//         <Col lg={3} md={6}>

//           <Card
//             className="shadow border-0 text-white h-100"
//             style={{
//               background: "#0d6efd",
//               borderRadius: "18px",
//             }}
//           >

//             <Card.Body className="text-center">

//               <FaClipboardList size={45} />

//               <h3 className="mt-3">
//                 {totalComplaints}
//               </h3>

//               <h5>
//                 My Complaints
//               </h5>

//             </Card.Body>

//           </Card>

//         </Col>

//         <Col lg={3} md={6}>

//           <Card
//             className="shadow border-0 text-dark h-100"
//             style={{
//               background: "#ffc107",
//               borderRadius: "18px",
//             }}
//           >

//             <Card.Body className="text-center">

//               <FaHourglassHalf size={45} />

//               <h3 className="mt-3">
//                 {pending}
//               </h3>

//               <h5>
//                 Pending
//               </h5>

//             </Card.Body>

//           </Card>

//         </Col>

//         <Col lg={3} md={6}>

//           <Card
//             className="shadow border-0 text-white h-100"
//             style={{
//               background: "#0dcaf0",
//               borderRadius: "18px",
//             }}
//           >

//             <Card.Body className="text-center">

//               <FaSpinner size={45} />

//               <h3 className="mt-3">
//                 {inProgress}
//               </h3>

//               <h5>
//                 In Progress
//               </h5>

//             </Card.Body>

//           </Card>

//         </Col>

//         <Col lg={3} md={6}>

//           <Card
//             className="shadow border-0 text-white h-100"
//             style={{
//               background: "#198754",
//               borderRadius: "18px",
//             }}
//           >

//             <Card.Body className="text-center">

//               <FaCheckCircle size={45} />

//               <h3 className="mt-3">
//                 {closed}
//               </h3>

//               <h5>
//                 Closed
//               </h5>

//             </Card.Body>

//           </Card>

//         </Col>

//       </Row>
//             <Row className="mb-4">

//         <Col lg={4}>

//           <Card className="shadow-lg border-0 rounded-4">

//             <Card.Header className="bg-primary text-white">

//               <h5 className="mb-0">
//                 My Complaint Status Overview
//               </h5>

//             </Card.Header>

//             <Card.Body className="d-flex justify-content-right">

//               <div
//                 style={{
//                   width: "350px",
//                   height: "180px",
//                 }}
//               >

//                 <Bar
//                   data={barData}
//                   options={{
//                     responsive: true,
//                     maintainAspectRatio: false,

//                     plugins: {
//                       legend: {
//                         display: false,
//                       },
//                       title: {
//                         display: false,
//                       },
//                     },

//                     scales: {
//                       y: {
//                         beginAtZero: true,
//                         ticks: {
//                           stepSize: 1,
//                           font: {
//                             size: 10,
//                           },
//                         },
//                       },

//                       x: {
//                         ticks: {
//                           font: {
//                             size: 10,
//                           },
//                         },
//                       },
//                     },
//                   }}
//                 />

//               </div>

//             </Card.Body>

//           </Card>

//         </Col>

//       </Row>
//             <Card className="shadow-lg border-0 rounded-4">

//         <Card.Header className="bg-success text-white">

//           <h5 className="mb-0">
//             My Recent Complaints
//           </h5>

//         </Card.Header>

//         <Card.Body>

//           <div className="table-responsive">

//             <table className="table table-hover table-bordered align-middle">

//               <thead className="table-dark">

//                 <tr>

//                   <th>#</th>

//                   <th>Complaint</th>

//                   <th>Status</th>

//                   <th>Date</th>

//                 </tr>

//               </thead>

//               <tbody>

//                 {

//                   complaints.length > 0 ? (

//                     complaints
//                       .slice(0, 5)
//                       .map((item, index) => (

//                         <tr key={item._id}>

//                           <td>{index + 1}</td>

//                           <td>{item.title}</td>

//                           <td>

//                             <span
//                               className={
//                                 item.status === "Pending"
//                                   ? "badge bg-warning text-dark"
//                                   : item.status === "In Progress"
//                                   ? "badge bg-info text-dark"
//                                   : item.status === "Closed"
//                                   ? "badge bg-success"
//                                   : "badge bg-danger"
//                               }
//                             >

//                               {item.status}

//                             </span>

//                           </td>

//                           <td>

//                             {new Date(item.createdAt).toLocaleDateString()}

//                           </td>

//                         </tr>

//                       ))

//                   ) : (

//                     <tr>

//                       <td
//                         colSpan="4"
//                         className="text-center text-muted py-4"
//                       >
//                         No complaints found.
//                       </td>

//                     </tr>

//                   )

//                 }

//               </tbody>

//             </table>

//           </div>

//         </Card.Body>

//       </Card>

//     </div>

//   );

// };

// export default UserDashboardHome;



import React, { useEffect, useState } from "react";
import axios from "axios";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";

import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import {
  FaClipboardList,
  FaHourglassHalf,
  FaSpinner,
  FaCheckCircle,
} from "react-icons/fa";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const UserDashboardHome = () => {
  const [complaints, setComplaints] = useState([]);

  const loadComplaints = async () => {
    try {

      const userId = localStorage.getItem("userId");

      const res = await axios.get(
        `http://localhost:5000/api/complaint/user/${userId}`
      );

      setComplaints(res.data.complaints);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const totalComplaints = complaints.length;

  const pending = complaints.filter(
    (item) => item.status === "Pending"
  ).length;

  const inProgress = complaints.filter(
    (item) => item.status === "In Progress"
  ).length;

  const closed = complaints.filter(
    (item) => item.status === "Closed"
  ).length;

  const notProceed = complaints.filter(
    (item) => item.status === "Not Proceed"
  ).length;

  const barData = {
    labels: [
      "Pending",
      "In Progress",
      "Not Proceed",
      "Closed",
    ],

    datasets: [
      {
        label: "Complaints",

        data: [
          pending,
          inProgress,
          notProceed,
          closed,
        ],

        backgroundColor: [
          "#ffc107",
          "#0dcaf0",
          "#dc3545",
          "#198754",
        ],

        borderRadius: 10,
      },
    ],
  };

  return (
    <div className="container-fluid p-4">
              <Card
        className="border-0 shadow-lg mb-4 text-white"
        style={{
          background: "linear-gradient(90deg,#0d6efd,#20c997)",
          borderRadius: "20px",
        }}
      >
        <Card.Body className="p-4">

          <h2 className="fw-bold">
            Welcome User 👋
          </h2>

          <p className="mb-0 fs-5">
            Manage your complaints and track their status from your dashboard.
          </p>

        </Card.Body>

      </Card>

      <Row className="g-4 mb-4">

        <Col lg={3} md={6}>

          <Card
            className="shadow border-0 text-white h-100"
            style={{
              background: "#0d6efd",
              borderRadius: "18px",
            }}
          >

            <Card.Body className="text-center">

              <FaClipboardList size={45} />

              <h3 className="mt-3">
                {totalComplaints}
              </h3>

              <h5>My Complaints</h5>

            </Card.Body>

          </Card>

        </Col>

        <Col lg={3} md={6}>

          <Card
            className="shadow border-0 text-dark h-100"
            style={{
              background: "#ffc107",
              borderRadius: "18px",
            }}
          >

            <Card.Body className="text-center">

              <FaHourglassHalf size={45} />

              <h3 className="mt-3">
                {pending}
              </h3>

              <h5>Pending</h5>

            </Card.Body>

          </Card>

        </Col>

        <Col lg={3} md={6}>

          <Card
            className="shadow border-0 text-white h-100"
            style={{
              background: "#0dcaf0",
              borderRadius: "18px",
            }}
          >

            <Card.Body className="text-center">

              <FaSpinner size={45} />

              <h3 className="mt-3">
                {inProgress}
              </h3>

              <h5>In Progress</h5>

            </Card.Body>

          </Card>

        </Col>

        <Col lg={3} md={6}>

          <Card
            className="shadow border-0 text-white h-100"
            style={{
              background: "#198754",
              borderRadius: "18px",
            }}
          >

            <Card.Body className="text-center">

              <FaCheckCircle size={45} />

              <h3 className="mt-3">
                {closed}
              </h3>

              <h5>Closed</h5>

            </Card.Body>

          </Card>

        </Col>

      </Row>
            <Row className="mb-4 justify-content-center">

        <Col lg={6} md={8} sm={12}>

          <Card className="shadow-lg border-0 rounded-4">

            <Card.Header className="bg-primary text-white">

              <h5 className="mb-0 text-center">
                My Complaint Status Overview
              </h5>

            </Card.Header>

            <Card.Body className="d-flex justify-content-center align-items-center">

              <div
                style={{
                  width: "300px",
                  height: "170px",
                }}
              >

                <Bar
                  data={barData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {
                      legend: {
                        display: false,
                      },
                      title: {
                        display: false,
                      },
                    },

                    scales: {
                      x: {
                        ticks: {
                          font: {
                            size: 10,
                          },
                        },
                        grid: {
                          display: false,
                        },
                      },

                      y: {
                        beginAtZero: true,

                        ticks: {
                          stepSize: 1,
                          font: {
                            size: 10,
                          },
                        },

                        grid: {
                          color: "#e9ecef",
                        },
                      },
                    },
                  }}
                />

              </div>

            </Card.Body>

          </Card>

        </Col>

      </Row>
            <Card className="shadow-lg border-0 rounded-4">

        <Card.Header className="bg-success text-white">

          <h5 className="mb-0">
            My Recent Complaints
          </h5>

        </Card.Header>

        <Card.Body>

          <div className="table-responsive">

            <table className="table table-hover table-bordered align-middle">

              <thead className="table-dark">

                <tr>

                  <th>#</th>
                  <th>Complaint</th>
                  <th>Status</th>
                  <th>Date</th>

                </tr>

              </thead>

              <tbody>

                {complaints.length > 0 ? (

                  complaints.slice(0, 5).map((item, index) => (

                    <tr key={item._id}>

                      <td>{index + 1}</td>

                      <td>{item.title}</td>

                      <td>

                        <span
                          className={
                            item.status === "Pending"
                              ? "badge bg-warning text-dark"
                              : item.status === "In Progress"
                              ? "badge bg-info text-dark"
                              : item.status === "Closed"
                              ? "badge bg-success"
                              : "badge bg-danger"
                          }
                        >
                          {item.status}
                        </span>

                      </td>

                      <td>

                        {new Date(item.createdAt).toLocaleDateString()}

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="4"
                      className="text-center text-muted py-4"
                    >
                      No complaints found.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </Card.Body>

      </Card>

    </div>

  );

};

export default UserDashboardHome;