const express = require("express");

const router = express.Router();


const {

addSettings,
getSettings

} = require("../controllers/settingsController");



router.post(
"/add",
addSettings
);



router.get(
"/",
getSettings
);



module.exports = router;