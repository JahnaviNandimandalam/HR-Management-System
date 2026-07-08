const express = require("express");
const router = express.Router();

const {
  getPolicy,
  savePolicy,
} = require("../controllers/leavePolicyController");

router.get("/", getPolicy);
router.post("/save", savePolicy);

module.exports = router;