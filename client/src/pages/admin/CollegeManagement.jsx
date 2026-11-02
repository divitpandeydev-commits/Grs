
// import React from 'react';
// import Button from 'react-bootstrap/Button';
// import axios from 'axios';
// import Form from 'react-bootstrap/Form';
// import Card from 'react-bootstrap/Card';
// import Table from 'react-bootstrap/Table';
// import { useState, useEffect } from 'react';
// import { Await } from 'react-router-dom';


// const CollegeManagement = () => {
//   const [data, setData] = useState({
//     name: '',
//     description: ''

//   })
//   const[mode,setEditMode] = useState(null)
//   const[editId, setEditId] = useState(null)
  
//   const [college, setCollege] = useState([])

//   const handleChange = (e) => {
//     setData(() => ({ ...data, [e.target.name]: e.target.value }))
//   }
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//      if(mode){

//       const res = await axios.put(`http://localhost:5000/api/college/${editId}`,data)
//       alert(res.data.msg)
//       setEditMode(false)
//       setData({
//         name : '',
//         description:''
        
//       })
//       handlefetch();
//      }
     
//      else{
//           const res = await axios.post(`http://localhost:5000/api/college/register`,data)
//           console.log(res);
//           window.alert(res.data.msg)
//           handlefetch();
//             setData({
//         name : '',
//         description:''
        
//       })

//      }

//     } catch (er) {
//       console.log(er)
//       window.alert("sorry try again")
//     }
//   }

//   // fetch data
//   const handlefetch = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/api/college/show')
//       console.log(res.data.college);
//       setCollege(res.data.college)

//     } catch (er) {
//       console.log(er);

//     }
//   }
//   useEffect(() => {
//     handlefetch();
//   }, [])


//   const handleEdit = (a) =>{
//     console.log(a);
//     setData({
//       name:a.name,
//       description:a.description
//     })
//     setEditMode(true)
//     setEditId(a._id)
    
//   }
//   console.log(data);
  
//  const handleDelete = async(a) =>{
//   const res  = await axios.delete(`http://localhost:5000/api/college/${a}`)
//   alert(res.data.msg)
//   handlefetch();
//  }



//   return (

//     <div>
//       <div className="container mt-4">

//         <Card className="shadow p-3 mb-5 bg-white rounded">
//           <Card.Header>
//             <h4>College Management</h4><br />
//           </Card.Header>

//           <Card.Body>
//             <Form method='POST' onSubmit={handleSubmit}>
//               <Form.Group className="mb-3" controlId="formCollegeName">
//                 <Form.Label className='fs-3 fw-bold'>College Name  </Form.Label>
//                 <input type="text" value={data.name} name='name' className='ms-3 col-sm-7 round' onChange={handleChange} />
//               </Form.Group>

//               <Form.Group className="" controlId="formDescription">
//                 <Form.Label className='fw-bold  fs-5 ' >Description</Form.Label> <br />
//                 <textarea name="description" id=""  className='col-sm-6'   onChange={handleChange} value={data.description} ></textarea>
//               </Form.Group>

//               <div className=''>
//                 <button className="btn btn-primary  "
//               variant="primary" type="submit">    
//                 {mode?"Update College":"Save College"}
//               </button>
//               </div>
//             </Form>
//           </Card.Body>
//         </Card>

//         <Card className="shadow p-3 mb-5 bg-white rounded mt-4">
//           <Card.Header>
//             <h4>Registered Colleges</h4>
//           </Card.Header>

//           <Card.Body>
//             <Table className='table' striped bordered hover responsive>
//               <thead>
//                 <tr>
//                   <th>S.No.</th>
//                   <th>College Name</th>
//                   <th>Description</th>
//                   <th>Status</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {college.map((item, i) => (
//                   <tr key={item._id}>
//                     <td>{i + 1}</td>
//                     <td>{item.name}</td>
//                     <td>{item.description}</td>
//                     <td>{item.status}</td>
//                     <td>
//                       <button className='btn btn-danger me-3' onClick={()=>{handleDelete(item._id)}}> Delete</button>
//                       <button className='btn btn-success me-3'onClick={()=>{handleEdit(item)}} >Edit</button>
//                       <button className='btn btn-'          >block</button>
//                       </td>
                    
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

// export default CollegeManagement;



import React from 'react';
import Button from 'react-bootstrap/Button';
import axios from 'axios';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import Table from 'react-bootstrap/Table';
import { useState, useEffect } from 'react';
import { Await } from 'react-router-dom';


const CollegeManagement = () => {
  const [data, setData] = useState({
    name: '',
    description: ''

  })
  const[mode,setEditMode] = useState(null)
  const[editId, setEditId] = useState(null)
  
  const [college, setCollege] = useState([])

  const handleChange = (e) => {
    setData(() => ({ ...data, [e.target.name]: e.target.value }))
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
     if(mode){

      const res = await axios.put(`http://localhost:5000/api/college/${editId}`,data)
      alert(res.data.msg)
      setEditMode(false)
      setData({
        name : '',
        description:''
        
      })
      handlefetch();
     }
     
     else{
          const res = await axios.post(`http://localhost:5000/api/college/register`,data)
          console.log(res);
          window.alert(res.data.msg)
          handlefetch();
            setData({
        name : '',
        description:''
        
      })

     }

    } catch (er) {
      console.log(er)
      window.alert("sorry try again")
    }
  }

  // fetch data
  const handlefetch = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/college/show')
      console.log(res.data);
      setCollege(res.data.college)

    } catch (er) {
      console.log(er);

    }
  }
  useEffect(() => {
    handlefetch();
  }, [])


  const handleEdit = (a) =>{
    console.log(a);
    setData({
      name:a.name,
      description:a.description
    })
    setEditMode(true)
    setEditId(a._id)
    
  }
  console.log(data);
  
 const handleDelete = async(a) =>{
  const res  = await axios.delete(`http://localhost:5000/api/college/${a}`)
  alert(res.data.msg)
  handlefetch();
 }

 const handleBlock = async(item) =>{
  const newStatus = item.status === "active" ? "inactive" : "active";
  const res = await axios.patch(`http://localhost:5000/api/college/${item._id}`,{status:newStatus})
  alert(res.data.msg)
  handlefetch();
 }



  return (

    <div>
      <div className="container mt-4">

        <Card className="shadow p-3 mb-5 bg-white rounded">
          <Card.Header>
            <h4>College Management</h4><br />
          </Card.Header>

          <Card.Body>
            <Form method='POST' onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formCollegeName">
                <Form.Label className='fs-3 fw-bold'>College Name  </Form.Label>
                <input type="text" value={data.name} name='name' className='ms-3 col-sm-7 round' onChange={handleChange} />
              </Form.Group>

              <Form.Group className="" controlId="formDescription">
                <Form.Label className='fw-bold  fs-5 ' >Description</Form.Label> <br />
                <textarea name="description" id=""  className='col-sm-6'   onChange={handleChange} value={data.description} ></textarea>
              </Form.Group>

              <div className=''>
                <button className="btn btn-primary  "
              variant="primary" type="submit">    
                {mode?"Update College":"Save College"}
              </button>
              </div>
            </Form>
          </Card.Body>
        </Card>

        <Card className="shadow p-3 mb-5 bg-white rounded mt-4">
          <Card.Header>
            <h4>Registered Colleges</h4>
          </Card.Header>

          <Card.Body>
            <Table className='table' striped bordered hover responsive>
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>College Name</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {college.map((item, i) => (
                  <tr key={item._id}>
                    <td>{i + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.description}</td>
                    <td>{item.status}</td>
                    <td>
                      <button className='btn btn-danger me-3' onClick={()=>{handleDelete(item._id)}}> Delete</button>
                      <button className='btn btn-success me-3'onClick={()=>{handleEdit(item)}} >Edit</button>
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

export default CollegeManagement;














