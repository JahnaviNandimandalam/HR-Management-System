const mongoose = require("mongoose");

const leavePolicySchema = new mongoose.Schema({
  casualLeave: {
    type: Number,
    default: 10,
  },

  sickLeave: {
    type: Number,
    default: 10,
  },

  annualLeave: {
    type: Number,
    default: 15,
  },

  emergencyLeave: {
    type: Number,
    default: 5,
  },
});

module.exports = mongoose.model("LeavePolicy", leavePolicySchema);