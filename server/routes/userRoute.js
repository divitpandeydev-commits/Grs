

const express = require("express");
const routes = express.Router();

const User = require("../models/User");
const bcrypt = require("bcryptjs");

// YuvaIntern Week 5 (Task 5): passwords are stored as bcrypt hashes,
// never as plain text (bcryptjs was already a dependency, but unused).
// withoutPassword() strips the hash before a user record is sent to a
// client. It works for a Mongoose document (toObject) and for a plain
// object, so the login, list and profile responses never leak it.
function withoutPassword(user) {
    if (!user) return user;
    const plain = typeof user.toObject === "function" ? user.toObject() : { ...user };
    delete plain.password;
    return plain;
}

// ==========================================
// Register API
// ==========================================

routes.post("/register", async (req, res) => {

    try {

        const {
            name,
            father,
            email,
            mobile,
            gender,
            dob,
            password,
            sessionId,
            collegeId,
            course,
            enrollment,
            address,
        } = req.body;

        if (
            !name ||
            !father ||
            !email ||
            !mobile ||
            !gender ||
            !dob ||
            !password ||
            !sessionId ||
            !collegeId ||
            !course ||
            !enrollment ||
            !address
        ) {

            return res.json({
                msg: "All Field Are Required",
            });

        }

        const isEmail = await User.findOne({
            email,
        });

        if (isEmail) {

            return res.json({
                msg: "Email Already Registered",
            });

        }

        const isEnrollment = await User.findOne({
            enrollment,
        });

        if (isEnrollment) {

            return res.json({
                msg: "Enrollment Already Registered",
            });

        }

        // Week 5: hash the password before it is stored. The plain
        // password never reaches the database.
        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({

            name,
            father,
            email,
            mobile,
            gender,
            dob,
            password: hashedPassword,
            sessionId,
            collegeId,
            course,
            enrollment,
            address,
            status: "active",

        });

        return res.json({

            msg: "Registered Successfully",

        });

    }

    catch (er) {

        console.log(er);

        return res.json({

            msg: "Server Error",

        });

    }

});

// ==========================================
// Login API
// ==========================================

routes.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.json({

                msg: "All Field Are Required",

            });

        }

        // Week 5: look the user up by email only, then compare the
        // supplied password against the stored bcrypt hash. The old
        // code matched { email, password } in plain text.
        const user = await User.findOne({

            email,

        });

        if (!user) {

            return res.json({

                msg: "Invalid Email Or Password",

            });

        }

        const passwordOk = await bcrypt.compare(password, user.password);

        if (!passwordOk) {

            return res.json({

                msg: "Invalid Email Or Password",

            });

        }

        if (user.status !== "active") {

            return res.json({

                msg: "User Is Inactive",

            });

        }

        return res.json({

            msg: "Login Successfully",

            user: withoutPassword(user),

        });

    }

    catch (er) {

        console.log(er);

        return res.json({

            msg: "Server Error",

        });

    }

});
// ==========================================
// Show All Users
// ==========================================

routes.get("/user", async (req, res) => {

    try {

        const data = await User.find({
            status: {
                $in: ["active", "inactive"],
            },
        })
            .populate("collegeId")
            .populate("sessionId");

        return res.json({

            msg: "User Fetched Successfully",

            user: data.map(withoutPassword),

        });

    }

    catch (er) {

        console.log(er);

        return res.json({

            msg: "Server Error",

        });

    }

});

// ==========================================
// Show Single User Profile
// ==========================================

routes.get("/profile/:id", async (req, res) => {

    try {

        const data = await User.findById(req.params.id)
            .populate("collegeId")
            .populate("sessionId");

        if (!data) {

            return res.json({

                msg: "User Not Found",

            });

        }

        return res.json({

            msg: "Profile Found",

            user: withoutPassword(data),

        });

    }

    catch (er) {

        console.log(er);

        return res.json({

            msg: "Server Error",

        });

    }

});

// ==========================================
// Update User Profile
// ==========================================

routes.put("/update/:id", async (req, res) => {

    try {

        await User.findByIdAndUpdate(

            req.params.id,

            req.body

        );

        return res.json({

            msg: "Profile Updated Successfully",

        });

    }

    catch (er) {

        console.log(er);

        return res.json({

            msg: "Server Error",

        });

    }

});
// ==========================================
// Change Password
// ==========================================

routes.put("/changepassword/:id", async (req, res) => {

    try {

        const { oldPassword, newPassword } = req.body;

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.json({

                msg: "User Not Found",

            });

        }

        // if (user.password !== oldPassword) {

        //     return res.json({

        //         msg: "Old Password Incorrect",

        //     });

        // }

        // user.password = newPassword;
        // Week 5: compare against the stored hash, then store the
        // new password hashed. The old code compared and stored
        // plain text.
        const oldPasswordOk = await bcrypt.compare(oldPassword, user.password);

        if (!oldPasswordOk) {
            return res.json({
                msg: "Old Password Incorrect",
            });
        }

        if (oldPassword === newPassword) {
            return res.json({
                msg: "New Password cannot be the same as Old Password",
            });
        }

        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        return res.json({

            msg: "Password Changed Successfully",

        });

    }

    catch (er) {

        console.log(er);

        return res.json({

            msg: "Server Error",

        });

    }

});

// ==========================================
// Block User
// ==========================================

routes.put("/block/:id", async (req, res) => {

    try {

        await User.findByIdAndUpdate(

            req.params.id,

            {
                status: "inactive",
            }

        );

        return res.json({

            msg: "User Blocked Successfully",

        });

    }

    catch (er) {

        console.log(er);

        return res.json({

            msg: "Server Error",

        });

    }

});

// ==========================================
// Unblock User
// ==========================================

routes.put("/unblock/:id", async (req, res) => {

    try {

        await User.findByIdAndUpdate(

            req.params.id,

            {
                status: "active",
            }

        );

        return res.json({

            msg: "User Activated Successfully",

        });

    }

    catch (er) {

        console.log(er);

        return res.json({

            msg: "Server Error",

        });

    }

});
// ==========================================
// Delete User (Soft Delete)
// ==========================================

routes.delete("/delete/:id", async (req, res) => {

    try {

        await User.findByIdAndUpdate(

            req.params.id,

            {
                status: "delete",
            }

        );

        return res.json({

            msg: "User Deleted Successfully",

        });

    }

    catch (er) {

        console.log(er);

        return res.json({

            msg: "Server Error",

        });

    }

});

// ==========================================
// Export Routes
// ==========================================

module.exports = routes;