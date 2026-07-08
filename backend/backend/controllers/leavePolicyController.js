const LeavePolicy = require("../models/LeavePolicy");

// Get Leave Policy
exports.getPolicy = async (req, res) => {
  try {
    let policy = await LeavePolicy.findOne();

    if (!policy) {
      policy = await LeavePolicy.create({
        casualLeave: 10,
        sickLeave: 10,
        annualLeave: 15,
        emergencyLeave: 5,
      });
    }

    res.json(policy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Save / Update Leave Policy
exports.savePolicy = async (req, res) => {
  try {
    let policy = await LeavePolicy.findOne();

    if (!policy) {
      policy = await LeavePolicy.create(req.body);
    } else {
      policy.casualLeave = req.body.casualLeave;
      policy.sickLeave = req.body.sickLeave;
      policy.annualLeave = req.body.annualLeave;
      policy.emergencyLeave = req.body.emergencyLeave;

      await policy.save();
    }

    res.json({
      message: "Leave policy saved successfully",
      policy,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};