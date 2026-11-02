// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Card from "react-bootstrap/Card";
// import Form from "react-bootstrap/Form";
// import Button from "react-bootstrap/Button";
// import Row from "react-bootstrap/Row";
// import Col from "react-bootstrap/Col";

// const UserDiscussionForum = () => {

//     const [forum, setForum] = useState([]);

//     const [data, setData] = useState({
//         title: "",
//         message: ""
//     });

//     const userId = localStorage.getItem("userId");

//     useEffect(() => {
//         fetchForum();
//     }, []);

//     const fetchForum = async () => {

//         try {

//             const res = await axios.get(
//                 "http://localhost:5000/api/forum/all"
//             );

//             if (res.data.success) {
//                 setForum(res.data.forum);
//             }

//         } catch (err) {
//             console.log(err);
//         }

//     };

//     const handleChange = (e) => {

//         setData({
//             ...data,
//             [e.target.name]: e.target.value
//         });

//     };

//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         try {

//             const res = await axios.post(
//                 "http://localhost:5000/api/forum/add",
//                 {
//                     userId,
//                     title: data.title,
//                     message: data.message
//                 }
//             );

//             alert(res.data.msg);

//             setData({
//                 title: "",
//                 message: ""
//             });

//             fetchForum();

//         } catch (err) {
//             console.log(err);
//         }

//     };

//     return (

//         <div className="container mt-4">

//             <h3 className="mb-4">
//                 Discussion Forum
//             </h3>

//             <Card className="shadow mb-4">

//                 <Card.Body>

//                     <Form onSubmit={handleSubmit}>

//                         <Form.Group className="mb-3">

//                             <Form.Label>
//                                 Title
//                             </Form.Label>

//                             <Form.Control
//                                 type="text"
//                                 name="title"
//                                 value={data.title}
//                                 onChange={handleChange}
//                                 required
//                             />

//                         </Form.Group>

//                         <Form.Group className="mb-3">

//                             <Form.Label>
//                                 Message
//                             </Form.Label>

//                             <Form.Control
//                                 as="textarea"
//                                 rows={4}
//                                 name="message"
//                                 value={data.message}
//                                 onChange={handleChange}
//                                 required
//                             />

//                         </Form.Group>

//                         <Button
//                             type="submit"
//                             variant="primary"
//                         >
//                             Post Discussion
//                         </Button>

//                     </Form>

//                 </Card.Body>

//             </Card>

//             <Row>
//                               {forum.map((item) => (

//                     <Col
//                         md={12}
//                         className="mb-4"
//                         key={item._id}
//                     >

//                         <Card className="shadow">

//                             <Card.Header>

//                                 <div className="d-flex justify-content-between">

//                                     <strong>
//                                         {item.userId?.name}
//                                     </strong>

//                                     <small>
//                                         {new Date(item.createdAt).toLocaleDateString()}
//                                     </small>

//                                 </div>

//                             </Card.Header>

//                             <Card.Body>

//                                 <Card.Title>
//                                     {item.title}
//                                 </Card.Title>

//                                 <Card.Text>
//                                     {item.message}
//                                 </Card.Text>

//                             </Card.Body>

//                         </Card>

//                     </Col>

//                 ))}

//             </Row>

//         </div>

//     );

// };

// export default UserDiscussionForum;




import React, { useEffect, useState } from "react";
import axios from "axios";

import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Badge from "react-bootstrap/Badge";

const UserDiscussionForum = () => {

    const [forum, setForum] = useState([]);

    const [data, setData] = useState({
        title: "",
        message: ""
    });

    const userId = localStorage.getItem("userId");

    useEffect(() => {

        fetchForum();

    }, []);

    const fetchForum = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/forum/all"
            );

            if (res.data.success) {

                setForum(res.data.forum);

            }

        } catch (err) {

            console.log(err);

        }

    };

    const handleChange = (e) => {

        setData({
            ...data,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/api/forum/add",
                {
                    userId,
                    title: data.title,
                    message: data.message
                }
            );

            alert(res.data.msg);

            setData({
                title: "",
                message: ""
            });

            fetchForum();

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="container mt-4">

            <h3 className="mb-4">
                Discussion Forum
            </h3>

            <Card className="shadow-lg border-0 mb-4">

                <Card.Body>

                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">

                            <Form.Label>
                                Title
                            </Form.Label>

                            <Form.Control
                                type="text"
                                name="title"
                                placeholder="Enter discussion title"
                                value={data.title}
                                onChange={handleChange}
                                required
                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Message
                            </Form.Label>

                            <Form.Control
                                as="textarea"
                                rows={4}
                                name="message"
                                placeholder="Write your discussion here..."
                                value={data.message}
                                onChange={handleChange}
                                required
                            />

                        </Form.Group>

                        <Button
                            type="submit"
                            variant="primary"
                        >
                            Post Discussion
                        </Button>

                    </Form>

                </Card.Body>

            </Card>

            <Row>

                {

                    forum.map((item) => (

                        <Col
                            md={12}
                            className="mb-4"
                            key={item._id}
                        >

                            <Card className="shadow-lg border-0">

                                <Card.Header className="bg-primary text-white">

                                    <div className="d-flex justify-content-between align-items-center">

                                        <div>

                                            <h5 className="mb-1">

                                                {item.title}

                                            </h5>

                                            <small>

                                                Posted By :

                                                {" "}

                                                {item.userId?.name}

                                            </small>

                                        </div>

                                        <Badge bg="light" text="dark">

                                            Discussion

                                        </Badge>

                                    </div>

                                </Card.Header>

                                <Card.Body>

                                    <p>

                                        <strong>
                                            Message :
                                        </strong>

                                    </p>

                                    <Card.Text>

                                        {item.message}

                                    </Card.Text>

                                    <hr />
                                    <h6 className="text-success mb-3">

                                        Admin Reply

                                    </h6>

                                    {
                                        item.reply ?

                                            <div className="alert alert-success">

                                                <strong>
                                                    Reply :
                                                </strong>

                                                <br />

                                                {item.reply}

                                                {
                                                    item.replyDate &&

                                                    <div className="mt-2">

                                                        <small className="text-muted">

                                                            Replied On :

                                                            {" "}

                                                            {
                                                                new Date(
                                                                    item.replyDate
                                                                ).toLocaleString()
                                                            }

                                                        </small>

                                                    </div>

                                                }

                                            </div>

                                            :

                                            <div className="alert alert-warning">

                                                No Reply Yet

                                            </div>

                                    }

                                </Card.Body>

                            </Card>

                        </Col>

                    ))

                }
            </Row>

            {
                forum.length === 0 && (

                    <Card className="shadow border-0">

                        <Card.Body className="text-center py-5">

                            <h4 className="text-muted">

                                No Discussions Found

                            </h4>

                            <p className="text-secondary mb-0">

                                No discussion has been posted yet.

                            </p>

                        </Card.Body>

                    </Card>

                )
            }

        </div>

    );

};

export default UserDiscussionForum;