const express = require('express');
const routes = express.Router();

const ComplaintType = require('../models/complaintType'); // Week 5 fix: the file is complaintType.js (lowercase c); the old capital-C path crashed the router on Linux.

// Register API
routes.post('/register', async (req, res) => {
  try {

    const { name, description } = req.body;

    if (!name || !description) {
      return res.json({ msg: "All field are Mandatory" });
    }

    const c = await ComplaintType.findOne({ name: name });

    if (c) {
      return res.json({ msg: "Complaint Type Already Exist" });
    }

    const complaintType = new ComplaintType({
      name: name,
      description: description,
      status: "active"
    });

    await complaintType.save();

    return res.json({ msg: "Complaint Type Registered" });

  } catch (er) {
    console.error(er);
    return res.json({ msg: "Server Error" });
  }
});

// Show Data API
routes.get('/show', async (req, res) => {
  try {

    const data = await ComplaintType.find({
  status: { $in: ['active', 'inactive'] }
});
    return res.json({
      msg: "Data fetched",
      complaintType: data
    });

  } catch (er) {
    console.error(er);
    return res.json({ msg: "Server Error" });
  }
});

// Update API
routes.put('/:id', async (req, res) => {
  try {

    const { id } = req.params;
    const { name, description } = req.body;

    await ComplaintType.findByIdAndUpdate(id, {
      name: name,
      description: description
    });

    return res.json({
      msg: "Complaint Type Update Successfully"
    });

  } catch (er) {
    console.error(er);
    return res.json({
      msg: "Server Error"
    });
  }
});

// Delete API
routes.delete('/:id', async (req, res) => {
  try {

    const { id } = req.params;

    await ComplaintType.findByIdAndUpdate(id, {
      status: "delete"
    });

    return res.json({
      msg: "Complaint Type Delete"
    });

  } catch (er) {
    console.error(er);
    return res.json({
      msg: "Server Error"
    });
  }
});

// Active Complaint Types
routes.get('/active', async (req, res) => {
  try {

    const data = await ComplaintType.find({
      status: "active"
    });

    return res.json({
      msg: "Complaint Type fetched",
      complaintType: data
    });

  } catch (er) {
    console.error(er);
    return res.json({
      msg: "Server Error"
    });
  }
});

// Block / Unblock API
routes.patch('/:id', async (req, res) => {
  try {

    const { id } = req.params;
    const { status } = req.body;

    await ComplaintType.findByIdAndUpdate(id, {
      status: status
    });

    return res.json({
      msg: "Status Update"
    });

  } catch (er) {
    console.error(er);
    return res.json({
      msg: "Server Error"
    });
  }
});

module.exports = routes;