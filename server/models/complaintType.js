const mongoose = require('mongoose');

const complaintTypeSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    status: {
      type: String,
      required: true,
      enum: ['active', 'inactive', 'delete']
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("ComplaintType", complaintTypeSchema);