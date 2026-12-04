// const express = require('express')
// const routes = express.Router();
// const Admin = require('../models/Admin')
// const jwt = require('jsonwebtoken')

// //admin register code

// routes.post('/register',async(req,res)=>{
//     try{
//         const{name , email , password} =req.body;
//         // check admin exist or not
//         const isExist = await Admin.countDocuments();
//         if(isExist>0){
//             return res.json({"msg":"Admin alredy exist"})
            
//         }
//         //check
//         const user = await Admin.findOne({email:email})
//         if(user){
//             return res.json({"msg":"Email alredy register"})
//         }
//         const a = await new Admin(req.body);
//         a.save();
//         res.json({"msg":"Admin Register Successfully"})

//     }catch(er){
//         console.log(er);
//         res.json({"msg":"Admin NOt register"})
        
//     }
// })


// routes.post('/login', async(req,res)=>{
//     try{
//         const {email,password} = req.body;
//         if(!email){
//             return res.json({"msg":"Email Not Entered"})
//         }
//         const user = await Admin.findOne({email:email})
//         if(!user){
//             return res.json({"msg":"Email Not Found"})
//         }
//         if(user.password==password){
//             const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{"expiresIn":"1d"})
//             res.json({
//                 "msg":"success",
//                 "adminId":user._id,
//                 "name":user.name,
//                 "token":token
//             })

//         }else{
//             return res.json({"msg":"Password is Incorrect"})
//         }

//     }catch(er){
//         console.log(er);
//         res.json({"msg":"Server error"})
        

//     }
// })


// module.exports = routes;


const express = require("express");
const routes = express.Router();
const Admin = require("../models/Admin");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// YuvaIntern Week 5 (Task 5): admin passwords are stored as bcrypt
// hashes, never as plain text (bcryptjs was already a dependency,
// but unused).

// ===============================
// Admin Register
// ===============================
routes.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if admin already exists
    const isExist = await Admin.countDocuments();

    if (isExist > 0) {
      return res.json({
        msg: "Admin already exist",
      });
    }

    // Check email
    const user = await Admin.findOne({ email });

    if (user) {
      return res.json({
        msg: "Email already register",
      });
    }

    // Week 5: hash the password before it is stored.
    const admin = new Admin({
      name,
      email,
      password: await bcrypt.hash(password, 10),
    });

    await admin.save();

    res.json({
      msg: "Admin Register Successfully",
    });
  } catch (err) {
    console.log(err);

    res.json({
      msg: "Admin Not Register",
    });
  }
});

// ===============================
// Admin Login
// ===============================
routes.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email) {
      return res.json({
        msg: "Email Not Entered",
      });
    }

    const user = await Admin.findOne({ email });

    if (!user) {
      return res.json({
        msg: "Email Not Found",
      });
    }

    // Week 5: compare against the stored bcrypt hash. The old code
    // compared plain text.
    const passwordOk = await bcrypt.compare(password, user.password);

    if (passwordOk) {
      const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
        }
      );

      return res.json({
        success: true,
        msg: "success",
        adminId: user._id,
        name: user.name,
        token,
      });
    }

    return res.json({
      success: false,
      msg: "Password is Incorrect",
    });
  } catch (err) {
    console.log(err);

    res.json({
      success: false,
      msg: "Server Error",
    });
  }
});

// ===============================
// Change Password
// ===============================
routes.put("/changepassword/:id", async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.json({
        success: false,
        msg: "All fields are mandatory",
      });
    }

    const admin = await Admin.findById(req.params.id);

    if (!admin) {
      return res.json({
        success: false,
        msg: "Admin not found",
      });
    }

    // if (admin.password !== currentPassword) {
    //   return res.json({
    //     success: false,
    //     msg: "Current Password is Incorrect",
    //   });
    // }

    // admin.password = newPassword;

    // Week 5: compare against the stored hash, then store the new
    // password hashed.
    const currentPasswordOk = await bcrypt.compare(
      currentPassword,
      admin.password
    );

    if (!currentPasswordOk) {
  return res.json({
    success: false,
    msg: "Current Password is Incorrect",
  });
}

if (currentPassword === newPassword) {
  return res.json({
    success: false,
    msg: "New Password cannot be the same as Current Password",
  });
}

admin.password = await bcrypt.hash(newPassword, 10);

    await admin.save();

    return res.json({
        success: true,
        msg: "Password Changed Successfully",
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      msg: "Server Error",
    });
  }
});

module.exports = routes;