const Leave = require("../models/Leave");
const LeaveBalance = require("../models/LeaveBalance");
const Notification = require("../models/Notification");

// Helper to compute inclusive days between two dates
function computeDays(fromDate, toDate) {
  const oneDay = 1000 * 60 * 60 * 24;
  const from = new Date(fromDate);
  const to = new Date(toDate);
  return Math.ceil((to - from) / oneDay) + 1;
}

function isTrackedLeaveType(type) {
  return ["Casual Leave", "Sick Leave", "Annual Leave", "Emergency Leave"].includes(type);
}

function getBalanceKey(leaveType) {
  switch (leaveType) {
    case "Casual Leave":
      return "casual";
    case "Sick Leave":
      return "sick";
    case "Annual Leave":
      return "annual";
    case "Emergency Leave":
      return "emergency";
    default:
      return null;
  }
}

function shouldReserveStatus(status) {
  return status !== "Rejected" && status !== "Cancelled";
}

function validateLeaveBalance(balance, leaveType, days) {
  const key = getBalanceKey(leaveType);
  if (!key) return null;
  const allocated = Number(
    balance[`${key}Allocated`] ??
    balance[`${key}Leave`] ??
    balance[`${key}`] ??
    0
  );
  const used = Number(
    balance[`${key}Used`] ??
    balance[`${key}UsedLeave`] ??
    0
  );
  if (allocated - used < days) {
    return `Not enough ${leaveType} balance`;
  }
  return null;
}

function createDefaultLeaveBalance(employeeId, employeeName, department) {
  return {
    employeeId,
    employeeName,
    department,
    basicSalary: 0,
    sickAllocated: 10,
    sickUsed: 0,
    casualAllocated: 10,
    casualUsed: 0,
    annualAllocated: 15,
    annualUsed: 0,
    maternityAllocated: 10,
    maternityUsed: 0,
    emergencyAllocated: 5,
    emergencyUsed: 0,
    usedLeave: 0,
  };
}

function adjustLeaveBalance(balance, leaveType, days, direction) {
  const key = getBalanceKey(leaveType);
  if (!key) return;
  const usedKey = `${key}Used`;
  balance[usedKey] = Number(balance[usedKey] ?? 0) + (direction === "decrement" ? days : -days);
  balance.usedLeave = Math.max(0, (balance.usedLeave || 0) + (direction === "decrement" ? days : -days));
}

function updateBalanceForStatusChange(balance, fromStatus, toStatus, leaveType, days) {
  const fromReserved = shouldReserveStatus(fromStatus);
  const toReserved = shouldReserveStatus(toStatus);
  if (fromReserved === toReserved) return;
  if (toReserved) {
    const errorMessage = validateLeaveBalance(balance, leaveType, days);
    if (errorMessage) {
      throw new Error(errorMessage);
    }
    adjustLeaveBalance(balance, leaveType, days, "decrement");
  } else {
    adjustLeaveBalance(balance, leaveType, days, "increment");
  }
}

// Apply / create a leave
exports.applyLeave = async (req, res) => {
  try {
    const employeeId = req.body.employeeId || `EMP-${Date.now()}`;
    const employeeName = req.body.employeeName || "Unknown Employee";
    const department = req.body.department || "Unassigned";
    const leaveType = req.body.leaveType;
    const status = req.body.status || "Pending";

    // Ensure a leave balance exists for the employee
    let balance = await LeaveBalance.findOne({ employeeId });
    if (!balance) {
      balance = await LeaveBalance.create(
        createDefaultLeaveBalance(employeeId, employeeName, department)
      );
    }

    const days = computeDays(req.body.fromDate, req.body.toDate);

    if (isTrackedLeaveType(leaveType) && shouldReserveStatus(status)) {
      const errorMessage = validateLeaveBalance(balance, leaveType, days);
      if (errorMessage) {
        return res.status(400).json({ message: errorMessage });
      }
      adjustLeaveBalance(balance, leaveType, days, "decrement");
      await balance.save();
    }

    const leave = await Leave.create({
      employeeId,
      employeeName: req.body.employeeName || employeeName,
      department: req.body.department || department,
      leaveType,
      fromDate: req.body.fromDate,
      toDate: req.body.toDate,
      reason: req.body.reason,
      status,
    });

    await Notification.create({
      title: "New Leave Request",
      message: `${leave.employeeName} applied for ${leave.leaveType}`,
      type: "Leave",
      read: false,
    });

    res.status(201).json({ message: "Leave applied", leave });
  } catch (error) {
    console.error("LEAVE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get all leaves
exports.getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Update leave (status or other fields)
exports.updateLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: "Leave not found" });

    const prevStatus = leave.status;
    const newStatus = req.body.status || prevStatus;
    const leaveType = leave.leaveType;
    const days = computeDays(leave.fromDate, leave.toDate);

    const balance = await LeaveBalance.findOne({ employeeId: leave.employeeId });
    if (balance && isTrackedLeaveType(leaveType) && prevStatus !== newStatus) {
      if (shouldReserveStatus(prevStatus) && !shouldReserveStatus(newStatus)) {
        adjustLeaveBalance(balance, leaveType, days, "increment");
      } else if (!shouldReserveStatus(prevStatus) && shouldReserveStatus(newStatus)) {
        const errorMessage = validateLeaveBalance(balance, leaveType, days);
        if (errorMessage) {
          return res.status(400).json({ message: errorMessage });
        }
        adjustLeaveBalance(balance, leaveType, days, "decrement");
      }
      await balance.save();
    }

    leave.status = newStatus;
    if (req.body.reason !== undefined) leave.reason = req.body.reason;
    if (req.body.fromDate) leave.fromDate = req.body.fromDate;
    if (req.body.toDate) leave.toDate = req.body.toDate;

    await leave.save();

    await Notification.create({
      title: `Leave ${leave.status}`,
      message: `${leave.employeeName}'s ${leave.leaveType} request is ${leave.status}`,
      type: "Leave",
      read: false,
    });

    res.json(leave);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Cancel leave (mark cancelled and restore if needed)
exports.cancelLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: "Leave not found" });

    const leaveType = leave.leaveType;
    const days = computeDays(leave.fromDate, leave.toDate);
    const balance = await LeaveBalance.findOne({ employeeId: leave.employeeId });
    if (balance && isTrackedLeaveType(leaveType) && shouldReserveStatus(leave.status)) {
      adjustLeaveBalance(balance, leaveType, days, "increment");
      await balance.save();
    }

    leave.status = "Cancelled";
    await leave.save();

    await Notification.create({
      title: "Leave Cancelled",
      message: `${leave.employeeName}'s leave was cancelled`,
      type: "Leave",
      read: false,
    });

    res.json(leave);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Delete leave (restore balance if approved or pending then delete)
exports.deleteLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: "Leave not found" });

    const leaveType = leave.leaveType;
    const days = computeDays(leave.fromDate, leave.toDate);
    const balance = await LeaveBalance.findOne({ employeeId: leave.employeeId });
    if (balance && isTrackedLeaveType(leaveType) && shouldReserveStatus(leave.status)) {
      adjustLeaveBalance(balance, leaveType, days, "increment");
      await balance.save();
    }

    await Leave.findByIdAndDelete(req.params.id);
    res.json({ message: "Leave deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
