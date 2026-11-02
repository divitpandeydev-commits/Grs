const express = require("express");
const routes = express.Router();

const Forum = require("../models/Forum");

// =========================
// Add Discussion
// =========================
routes.post("/add", async (req, res) => {
    try {

        const { userId, title, message } = req.body;

        if (!userId || !title || !message) {
            return res.json({
                success: false,
                msg: "All fields are mandatory"
            });
        }

        const forum = new Forum({
            userId,
            title,
            message
        });

        await forum.save();

        res.json({
            success: true,
            msg: "Discussion Added Successfully"
        });

    } catch (err) {

        console.log(err);

        res.json({
            success: false,
            msg: "Server Error"
        });

    }
});

// =========================
// Get All Discussions
// =========================
routes.get("/all", async (req, res) => {
    try {

        const forum = await Forum.find()
            .populate("userId", "name email")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            forum
        });

    } catch (err) {

        console.log(err);

        res.json({
            success: false,
            msg: "Server Error"
        });

    }
});


// =========================
// Admin Reply
// =========================

routes.put("/reply/:id", async (req, res) => {

    try {

        const { reply } = req.body;

        if (!reply) {

            return res.json({
                success: false,
                msg: "Reply is required"
            });

        }

        await Forum.findByIdAndUpdate(
            req.params.id,
            {
                reply,
                replyDate: new Date()
            }
        );

        res.json({
            success: true,
            msg: "Reply Added Successfully"
        });

    } catch (err) {

        console.log(err);

        res.json({
            success: false,
            msg: "Server Error"
        });

    }

});

// =========================
// Delete Discussion
// =========================
routes.delete("/delete/:id", async (req, res) => {
    try {

        await Forum.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            msg: "Discussion Deleted Successfully"
        });

    } catch (err) {

        console.log(err);

        res.json({
            success: false,
            msg: "Server Error"
        });

    }
});

module.exports = routes;