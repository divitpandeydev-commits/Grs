const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const Complaint = require("../models/Complaint");

// ===========================
// Add Complaint
// ===========================
router.post("/add", async (req, res) => {
  try {
    const {
      userId,
      complaintTypeId,
      title,
      description,
    } = req.body;

    if (
      !userId ||
      !complaintTypeId ||
      !title ||
      !description
    ) {
      return res.json({
        msg: "All fields are mandatory",
      });
    }

    const complaint = await Complaint.create({
      userId,
      complaintTypeId,
      title,
      description,
    });

    res.json({
      msg: "Complaint Submitted Successfully",
      complaint,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      msg: "Server Error",
    });
  }
});

// ===========================
// Get All Complaints (Admin)
// ===========================
router.get("/all", async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("userId")
      .populate("complaintTypeId")
      .sort({ createdAt: -1 });

    res.json({
      complaints,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      msg: "Server Error",
    });
  }
});

// ===========================
// Get Complaints of One User
// ===========================
router.get("/user/:id", async (req, res) => {
  try {
    const complaints = await Complaint.find({
      userId: req.params.id,
    })
      .populate("complaintTypeId")
      .sort({ createdAt: -1 });

    res.json({
      complaints,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      msg: "Server Error",
    });
  }
});

// ===========================
// Get One Complaint by ID
// Added in YuvaIntern Week 3 (Task 3). Lets the Task 2 detail view
// fetch a single complaint directly instead of relying on the list.
// Unlike most older routes in this file, which answer with HTTP 200
// even for errors, this endpoint uses proper status codes:
// 400 for a malformed id, 404 when no complaint has that id.
// ===========================
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        msg: "Invalid complaint id",
      });
    }

    const complaint = await Complaint.findById(id)
      .populate("userId")
      .populate("complaintTypeId");

    if (!complaint) {
      return res.status(404).json({
        msg: "Complaint not found",
      });
    }

    res.json({
      complaint,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      msg: "Server Error",
    });
  }
});

// ===========================
// Update Status & Reply (Admin)
// ===========================
router.put("/update/:id", async (req, res) => {
  try {
    const { status, adminReply } = req.body;

    await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        status,
        adminReply,
      }
    );

    res.json({
      msg: "Complaint Updated Successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      msg: "Server Error",
    });
  }
});

module.exports = router;