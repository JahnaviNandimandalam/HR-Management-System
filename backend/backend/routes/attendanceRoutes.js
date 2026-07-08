const express = require("express");

const router = express.Router();

const {
  checkIn,
  checkOut,
  getAttendance,
  deleteAttendance,
} = require("../controllers/attendanceController");

// GET ALL ATTENDANCE
router.get("/", getAttendance);

// CHECK IN
router.post("/checkin", checkIn);

// CHECK OUT
router.put("/checkout/:id", checkOut);

// DELETE ATTENDANCE
router.delete("/:id", deleteAttendance);

module.exports = router;