const express = require("express");

const router = express.Router();


const {

applyLeave,
getLeaves,
updateLeave,
cancelLeave,
deleteLeave

} = require("../controllers/leaveController");


console.log("POST /api/leaves/add route registered");


router.post(
"/add",
applyLeave
);



router.get(
"/",
getLeaves
);



router.put(
"/update/:id",
updateLeave
);



router.put(
"/cancel/:id",
cancelLeave
);



router.delete(
"/delete/:id",
deleteLeave
);




module.exports = router;