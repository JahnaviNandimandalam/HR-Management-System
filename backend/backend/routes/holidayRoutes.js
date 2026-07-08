const express=require("express");

const router=express.Router();


const {

addHoliday,
getHolidays,
updateHoliday,
deleteHoliday


}=require("../controllers/holidayController");





router.post(
"/add",
addHoliday
);



router.get(
"/",
getHolidays
);



router.put(
"/update/:id",
updateHoliday
);



router.delete(
"/delete/:id",
deleteHoliday
);



module.exports=router;