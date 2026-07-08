const Attendance = require("../models/Attendance");
const Notification = require("../models/Notification");

// =========================
// CHECK IN
// =========================
exports.checkIn = async (req, res) => {
  try {
    const attendance = await Attendance.create({
  employeeId: req.body.employeeId,
  employeeName: req.body.employeeName,
  department: req.body.department,
  date: req.body.date,
  checkIn: req.body.checkIn,
  checkOut: req.body.checkOut,
  status: req.body.status,
});

    await Notification.create({
      title: "Employee Checked In",
      message: `${attendance.employeeName} checked in successfully`,
      type: "Attendance",
      read: false,
    });

    res.status(201).json({
      message: "Check In Successful",
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// CHECK OUT
// =========================
exports.checkOut = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance record not found",
      });
    }

    attendance.checkOut = req.body.checkOut;

    await attendance.save();

    await Notification.create({
      title: "Employee Checked Out",
      message: `${attendance.employeeName} checked out successfully`,
      type: "Attendance",
      read: false,
    });

    res.json({
      message: "Check Out Successful",
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// GET ALL ATTENDANCE
// =========================
exports.getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find().sort({
      createdAt: -1,
    });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// DELETE ATTENDANCE
// =========================
exports.deleteAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndDelete(req.params.id);

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance record not found",
      });
    }

    await Notification.create({
      title: "Attendance Deleted",
      message: `${attendance.employeeName}'s attendance deleted`,
      type: "Attendance",
      read: false,
    });

    res.json({
      message: "Attendance deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};