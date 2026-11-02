// import React, { useState } from "react";
// import axios from "axios";
// import Card from "react-bootstrap/Card";
// import Form from "react-bootstrap/Form";
// import Button from "react-bootstrap/Button";

// const UserChangePassword = () => {

//     const userId = localStorage.getItem("userId");

//     const [data, setData] = useState({
//         currentPassword: "",
//         newPassword: "",
//         confirmPassword: ""
//     });

//     const handleChange = (e) => {

//         setData({
//             ...data,
//             [e.target.name]: e.target.value
//         });

//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         if (data.newPassword !== data.confirmPassword) {

//             alert("New Password and Confirm Password do not match.");

//             return;

//         }

//         try {

//             const res = await axios.put(
//                 `http://localhost:5000/api/user/changepassword/${userId}`,
//                 {
//                     currentPassword: data.currentPassword,
//                     newPassword: data.newPassword
//                 }
//             );

//             alert(res.data.msg);

//             if (res.data.success) {

//                 setData({
//                     currentPassword: "",
//                     newPassword: "",
//                     confirmPassword: ""
//                 });

//             }

//         } catch (err) {

//             console.log(err);

//         }

//     };

//     return (

//         <div className="container mt-4">

//             <Card className="shadow">

//                 <Card.Header>

//                     <h3 className="mb-0">
//                         Change Password
//                     </h3>

//                 </Card.Header>

//                 <Card.Body>

//                     <Form onSubmit={handleSubmit}>

//                         <Form.Group className="mb-3">

//                             <Form.Label>
//                                 Current Password
//                             </Form.Label>

//                             <Form.Control
//                                 type="password"
//                                 name="currentPassword"
//                                 value={data.currentPassword}
//                                 onChange={handleChange}
//                                 required
//                             />

//                         </Form.Group>

//                         <Form.Group className="mb-3">

//                             <Form.Label>
//                                 New Password
//                             </Form.Label>

//                             <Form.Control
//                                 type="password"
//                                 name="newPassword"
//                                 value={data.newPassword}
//                                 onChange={handleChange}
//                                 required
//                             />

//                         </Form.Group>

//                         <Form.Group className="mb-3">

//                             <Form.Label>
//                                 Confirm Password
//                             </Form.Label>

//                             <Form.Control
//                                 type="password"
//                                 name="confirmPassword"
//                                 value={data.confirmPassword}
//                                 onChange={handleChange}
//                                 required
//                             />

//                         </Form.Group>
//                                                 <Button
//                             variant="primary"
//                             type="submit"
//                         >
//                             Update Password
//                         </Button>

//                     </Form>

//                 </Card.Body>

//             </Card>

//         </div>

//     );

// };

// export default UserChangePassword;


import React, { useState } from "react";
import axios from "axios";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const UserChangePassword = () => {

  const userId = localStorage.getItem("userId");

  const [data, setData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // if (data.newPassword !== data.confirmPassword) {
    //   alert("New Password and Confirm Password do not match.");
    //   return;
    // }
    if (data.newPassword !== data.confirmPassword) {
  alert("New Password and Confirm Password do not match.");
  return;
}

if (data.oldPassword === data.newPassword) {
  alert("New Password cannot be the same as Old Password.");
  return;
}

if (data.newPassword.length < 6) {
  alert("Password must be at least 6 characters.");
  return;
}

    try {

      const res = await axios.put(
        `http://localhost:5000/api/user/changepassword/${userId}`,
        {
          oldPassword: data.oldPassword,
          newPassword: data.newPassword,
        }
      );

      alert(res.data.msg);

      if (res.data.msg === "Password Changed Successfully") {
        setData({
          oldPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      }

    } catch (err) {
      console.log(err);
      alert("Server Error");
    }
  };

  return (
    <div className="container mt-4">

      <Card className="shadow">

        <Card.Header className="bg-primary text-white">
          <h3 className="mb-0">Change Password</h3>
        </Card.Header>

        <Card.Body>

          <Form onSubmit={handleSubmit}>

            <Form.Group className="mb-3">
              <Form.Label>Old Password</Form.Label>
              <Form.Control
                type="password"
                name="oldPassword"
                value={data.oldPassword}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>New Password</Form.Label>
              <Form.Control
                type="password"
                name="newPassword"
                value={data.newPassword}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control
                type="password"
                name="confirmPassword"
                value={data.confirmPassword}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Update Password
            </Button>

          </Form>

        </Card.Body>

      </Card>

    </div>
  );
};

export default UserChangePassword;