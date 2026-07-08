const express = require("express");

const router = express.Router();


const {

addDepartment,
getDepartments,
updateDepartment,
deleteDepartment

}=require("../controllers/departmentController");



router.get(
"/",
getDepartments
);



router.post(
"/add",
addDepartment
);



router.put(
"/update/:id",
updateDepartment
);



router.delete(
"/:id",
deleteDepartment
);



module.exports = router;