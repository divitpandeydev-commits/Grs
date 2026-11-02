




// import React from 'react';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import Card from 'react-bootstrap/Card';
// import Table from 'react-bootstrap/Table';
// import axios from 'axios';
// import { useState, useEffect } from 'react';

// const ComplaintTypes = () => {

//   const [data, setData] = useState({
//     name: '',
//     description: ''
//   });

//   const [complaintType, setComplaintType] = useState([]);

//   // Handle Input Change
//   const handleChange = (e) => {
//     setData(() => ({
//       ...data,
//       [e.target.name]: e.target.value
//     }));
//   };

//   // Register Complaint Type
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {

//       const res = await axios.post(
//         'http://localhost:5000/api/complainttype/register',
//         data
//       );

//       console.log(res);

//       window.alert("Complaint Type Registered Successfully");

//       handlefetch();

//       setData({
//         name: '',
//         description: ''
//       });

//     } catch (er) {

//       console.log(er);

//       window.alert("Sorry! Try Again");

//     }
//   };

//   // Fetch Complaint Types
//   const handlefetch = async () => {

//     try {

//       const res = await axios.get(
//         'http://localhost:5000/api/complainttype/show'
//       );

//       console.log(res.data.complaintType);

//       setComplaintType(res.data.complaintType);

//     } catch (er) {

//       console.log(er);

//     }

//   };

//   useEffect(() => {

//     handlefetch();

//   }, []);

//   return (

//     <div>

//       <div className="container mt-4">

//         {/* Form Card */}

//         <Card className="shadow p-3 mb-5 bg-white rounded">

//           <Card.Header>

//             <h4>Add Complaint Type</h4>

//           </Card.Header>

//           <Card.Body>

//             <Form method="POST" onSubmit={handleSubmit}>

//               <Form.Group className="mb-3">

//                 <Form.Label className="fw-bold fs-5">

//                   Complaint Type

//                 </Form.Label>

//                 <Form.Control
//                   type="text"
//                   name="name"
//                   value={data.name}
//                   onChange={handleChange}
//                   placeholder="Enter Complaint Type"
//                 />

//               </Form.Group>

//               <Form.Group className="mb-3">

//                 <Form.Label className="fw-bold fs-5">

//                   Description

//                 </Form.Label>

//                 <Form.Control
//                   as="textarea"
//                   rows={3}
//                   name="description"
//                   value={data.description}
//                   onChange={handleChange}
//                   placeholder="Enter Description"
//                 />

//               </Form.Group>

//               <Button variant="primary" type="submit">

//                 Save Type

//               </Button>

//             </Form>

//           </Card.Body>

//         </Card>

//         {/* Table Card */}

//         <Card className="shadow p-3 mb-5 bg-white rounded">

//           <Card.Header>

//             <h4>Complaint Type List</h4>

//           </Card.Header>

//           <Card.Body>

//             <Table
//               striped
//               bordered
//               hover
//               responsive
//             >

//               <thead>

//                 <tr>

//                   <th>S.No.</th>

//                   <th>Complaint Type</th>

//                   <th>Description</th>

//                   <th>Status</th>
//                     <th>Action</th>
//                 </tr>

//               </thead>

//               <tbody>

//                 {complaintType.map((item, i) => (

//                   <tr key={item._id}>

//                     <td>{i + 1}</td>

//                     <td>{item.name}</td>

//                     <td>{item.description}</td>

//                     <td>{item.status}</td>

//                   </tr>

//                 ))}

//               </tbody>

//             </Table>

//           </Card.Body>

//         </Card>

//       </div>

//     </div>

//   );

// };

// export default ComplaintTypes;



import React from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import Table from 'react-bootstrap/Table';
import axios from 'axios';
import { useState, useEffect } from 'react';

const ComplaintTypes = () => {

  const [data, setData] = useState({
    name: '',
    description: ''
  });

  const[mode,setEditMode] = useState(null)
  const[editId, setEditId] = useState(null)

  const [complaintType, setComplaintType] = useState([]);

  // Handle Input Change
  const handleChange = (e) => {
    setData(() => ({
      ...data,
      [e.target.name]: e.target.value
    }));
  };

  // Register / Update Complaint Type
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      if(mode){

        const res = await axios.put(`http://localhost:5000/api/complainttype/${editId}`,data)
        alert(res.data.msg)
        setEditMode(false)
        setData({
          name: '',
          description: ''
        })
        handlefetch();
      }

      else{

        const res = await axios.post(
          'http://localhost:5000/api/complainttype/register',
          data
        );

        console.log(res);

        window.alert(res.data.msg);

        handlefetch();

        setData({
          name: '',
          description: ''
        });
      }

    } catch (er) {

      console.log(er);

      window.alert("Sorry! Try Again");

    }
  };

  // Fetch Complaint Types
  const handlefetch = async () => {

    try {

      const res = await axios.get(
        'http://localhost:5000/api/complainttype/show'
      );

      console.log(res.data.complaintType);

      setComplaintType(res.data.complaintType);

    } catch (er) {

      console.log(er);

    }

  };

  useEffect(() => {

    handlefetch();

  }, []);

  const handleEdit = (a) =>{
    console.log(a);
    setData({
      name:a.name,
      description:a.description
    })
    setEditMode(true)
    setEditId(a._id)

  }

  const handleDelete = async(a) =>{
    const res = await axios.delete(`http://localhost:5000/api/complainttype/${a}`)
    alert(res.data.msg)
    handlefetch();
  }

  const handleBlock = async(item) =>{
    const newStatus = item.status === "active" ? "inactive" : "active";
    const res = await axios.patch(`http://localhost:5000/api/complainttype/${item._id}`,{status:newStatus})
    alert(res.data.msg)
    handlefetch();
  }

  return (

    <div>

      <div className="container mt-4">

        {/* Form Card */}

        <Card className="shadow p-3 mb-5 bg-white rounded">

          <Card.Header>

            <h4>Add Complaint Type</h4>

          </Card.Header>

          <Card.Body>

            <Form method="POST" onSubmit={handleSubmit}>

              <Form.Group className="mb-3">

                <Form.Label className="fw-bold fs-5">

                  Complaint Type

                </Form.Label>

                <Form.Control
                  type="text"
                  name="name"
                  value={data.name}
                  onChange={handleChange}
                  placeholder="Enter Complaint Type"
                />

              </Form.Group>

              <Form.Group className="mb-3">

                <Form.Label className="fw-bold fs-5">

                  Description

                </Form.Label>

                <Form.Control
                  as="textarea"
                  rows={3}
                  name="description"
                  value={data.description}
                  onChange={handleChange}
                  placeholder="Enter Description"
                />

              </Form.Group>

              <Button variant="primary" type="submit">

                {mode?"Update Type":"Save Type"}

              </Button>

            </Form>

          </Card.Body>

        </Card>

        {/* Table Card */}

        <Card className="shadow p-3 mb-5 bg-white rounded">

          <Card.Header>

            <h4>Complaint Type List</h4>

          </Card.Header>

          <Card.Body>

            <Table
              striped
              bordered
              hover
              responsive
            >

              <thead>

                <tr>

                  <th>S.No.</th>

                  <th>Complaint Type</th>

                  <th>Description</th>

                  <th>Status</th>
                    <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {complaintType.map((item, i) => (

                  <tr key={item._id}>

                    <td>{i + 1}</td>

                    <td>{item.name}</td>

                    <td>{item.description}</td>

                    <td>{item.status}</td>

                    <td>
                      <button className='btn btn-danger me-3' onClick={()=>{handleDelete(item._id)}}> Delete</button>
                      <button className='btn btn-success me-3' onClick={()=>{handleEdit(item)}}>Edit</button>
                      <button className={`btn me-3 ${item.status === "active" ? "btn-warning" : "btn-secondary"}`} onClick={()=>{handleBlock(item)}}>
                        {item.status === "active" ? "Block" : "Unblock"}
                      </button>
                    </td>

                  </tr>

                ))}

              </tbody>

            </Table>

          </Card.Body>

        </Card>

      </div>

    </div>

  );

};

export default ComplaintTypes;
