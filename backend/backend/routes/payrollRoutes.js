const express=require("express");

const router=express.Router();


const {
addPayroll,
getPayroll,
updatePayroll,
deletePayroll

}=require("../controllers/payrollController");



router.post(
"/add",
addPayroll
);



router.get(
"/",
getPayroll
);



router.put(
"/update/:id",
updatePayroll
);
router.delete(
"/delete/:id",
deletePayroll
);




module.exports=router;