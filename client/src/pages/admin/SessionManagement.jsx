// import React from 'react';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import Card from 'react-bootstrap/Card';
// import Table from 'react-bootstrap/Table';
// import { useState } from 'react';
// import axios from 'axios';

// const SessionManagement = () => {
//    const [data,setData] = useState({
//     name:'',
//     description:''

//   })

//   const handleChange =(e)=>{
//     setData(()=>({...data,[e.target.name]:e.target.value}))
//   }
//   const handleSubmit = async(e)=>{
//     e.preventDefault();
//     try{
//       const res = await axios.post('http://localhost:5000/api/session/register',data)
//       console.log(res);
//       window.alert("College Register")
      
//     }catch(er){
//       console.log(er)
//       window.alert("sorry try again")
//     }
//   }
  

//   return (
//     <div>
//       <div className="container mt-4">

//         <Card className="shadow p-3 mb-5 bg-white rounded">
//           <Card.Header>
//             <h4>Add New Session</h4>
//           </Card.Header>

//           <Card.Body>
//             <Form method='POST' onSubmit={handleSubmit}>
//               <Form.Group className="mb-3" controlId="formCollegeName">
//                 <Form.Label className='fs-3' >Session Value</Form.Label>
//                 <input type="text" name='name'className='col-sm-7 ms-4' onChange={handleChange}/>
//               </Form.Group>

              

//               <Button variant="primary" type="submit">
//                 Submit
//               </Button>
//             </Form>
//           </Card.Body>
//         </Card>

//         <Card className="shadow p-3 mb-5 bg-white rounded mt-4">
//           <Card.Header>
//             <h4>Registered Sessions</h4>
//           </Card.Header>

//           <Card.Body>
//             <Table striped bordered hover responsive>
//               <thead>
//                 <tr>
//                   <th>S.No.</th>
//                   <th>SESSION</th>
//                   <th>CREATED BY</th>
//                   <th>ACTIONS</th>
//                 </tr>
//               </thead>
  
//               <tbody>
//                   {session.map((item, i) => (
//                   <tr>
//                     <td>{i + 1}</td>
//                     <td>{item.name}</td>
                    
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

// export default SessionManagement;


// import React from 'react';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import Card from 'react-bootstrap/Card';
// import Table from 'react-bootstrap/Table';
// import axios from 'axios';
// import { useState, useEffect } from 'react';

// const SessionManagement = () => {

//   const [data, setData] = useState({
//     name: ''
//   });

//   const [session, setSession] = useState([]);

//   // Handle Input
//   const handleChange = (e) => {
//     setData(() => ({
//       ...data,
//       [e.target.name]: e.target.value
//     }));
//   };

//   // Register Session
//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     try {

//       const res = await axios.post(
//         'http://localhost:5000/api/session/register',
//         data
//       );

//       console.log(res);

//       window.alert("Session Registered Successfully");

//       handlefetch();

//       setData({
//         name: ''
//       });

//     } catch (er) {

//       console.log(er);

//       window.alert("Sorry! Try Again");

//     }

//   };

//   // Fetch Sessions
//   const handlefetch = async () => {

//     try {

//       const res = await axios.get(
//         'http://localhost:5000/api/session/show'
//       );

//       console.log(res.data.session);

//       setSession(res.data.session);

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

//         {/* Form */}

//         <Card className="shadow p-3 mb-5 bg-white rounded">

//           <Card.Header>

//             <h4>Add New Session</h4>

//           </Card.Header>

//           <Card.Body>

//             <Form method="POST" onSubmit={handleSubmit}>

//               <Form.Group className="mb-3">

//                 <Form.Label className="fw-bold fs-5">

//                   Session Value

//                 </Form.Label>

//                 <Form.Control
//                   type="text"
//                   name="name"
//                   value={data.name}
//                   onChange={handleChange}
//                   placeholder="Enter Session"
//                 />

//               </Form.Group>

//               <Button variant="primary" type="submit">

//                 Submit

//               </Button>

//             </Form>

//           </Card.Body>

//         </Card>

//         {/* Table */}

//         <Card className="shadow p-3 mb-5 bg-white rounded">

//           <Card.Header>

//             <h4>Registered Sessions</h4>

//           </Card.Header>

//           <Card.Body>

//             <Table striped bordered hover responsive>

//               <thead>

//                 <tr>

//                   <th>S.No.</th>

//                   <th>Session</th>

//                   <th>Status</th>
//                     <th>Action</th>
//                 </tr>

//               </thead>

//               <tbody>

//                 {session.map((item, i) => (

//                   <tr key={item._id}>

//                     <td>{i + 1}</td>

//                     <td>{item.name}</td>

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

// export default SessionManagement;


import React from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import Table from 'react-bootstrap/Table';
import axios from 'axios';
import { useState, useEffect } from 'react';

const SessionManagement = () => {

  const [data, setData] = useState({
    name: ''
  });

  const[mode,setEditMode] = useState(null)
  const[editId, setEditId] = useState(null)

  const [session, setSession] = useState([]);

  // Handle Input
  const handleChange = (e) => {
    setData(() => ({
      ...data,
      [e.target.name]: e.target.value
    }));
  };

  // Register / Update Session
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if(mode){

        const res = await axios.put(`http://localhost:5000/api/session/${editId}`,data)
        alert(res.data.msg)
        setEditMode(false)
        setData({
          name: ''
        })
        handlefetch();
      }

      else{

        const res = await axios.post(
          'http://localhost:5000/api/session/register',
          data
        );

        console.log(res);

        window.alert(res.data.msg);

        handlefetch();

        setData({
          name: ''
        });
      }

    } catch (er) {

      console.log(er);

      window.alert("Sorry! Try Again");

    }

  };

  // Fetch Sessions
  const handlefetch = async () => {

    try {

      const res = await axios.get(
        'http://localhost:5000/api/session/show'
      );

      console.log(res.data.session);

      setSession(res.data.session);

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
      name:a.name
    })
    setEditMode(true)
    setEditId(a._id)

  }

  const handleDelete = async(a) =>{
    const res = await axios.delete(`http://localhost:5000/api/session/${a}`)
    alert(res.data.msg)
    handlefetch();
  }

  const handleBlock = async(item) =>{
    const newStatus = item.status === "active" ? "inactive" : "active";
    const res = await axios.patch(`http://localhost:5000/api/session/${item._id}`,{status:newStatus})
    alert(res.data.msg)
    handlefetch();
  }

  return (

    <div>

      <div className="container mt-4">

        {/* Form */}

        <Card className="shadow p-3 mb-5 bg-white rounded">

          <Card.Header>

            <h4>Add New Session</h4>

          </Card.Header>

          <Card.Body>

            <Form method="POST" onSubmit={handleSubmit}>

              <Form.Group className="mb-3">

                <Form.Label className="fw-bold fs-5">

                  Session Value

                </Form.Label>

                <Form.Control
                  type="text"
                  name="name"
                  value={data.name}
                  onChange={handleChange}
                  placeholder="Enter Session"
                />

              </Form.Group>

              <Button variant="primary" type="submit">

                {mode?"Update Session":"Submit"}

              </Button>

            </Form>

          </Card.Body>

        </Card>

        {/* Table */}

        <Card className="shadow p-3 mb-5 bg-white rounded">

          <Card.Header>

            <h4>Registered Sessions</h4>

          </Card.Header>

          <Card.Body>

            <Table striped bordered hover responsive>

              <thead>

                <tr>

                  <th>S.No.</th>

                  <th>Session</th>

                  <th>Status</th>
                    <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {session.map((item, i) => (

                  <tr key={item._id}>

                    <td>{i + 1}</td>

                    <td>{item.name}</td>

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

export default SessionManagement;