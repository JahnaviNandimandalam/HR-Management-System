const express=require("express");

const router=express.Router();


const {
addBalance,
getBalances,
deleteBalance

}=require("../controllers/leaveBalanceController");



router.post(
"/add",
addBalance
);


router.get(
"/",
getBalances
);


router.delete(
"/:id",
deleteBalance
);



module.exports=router;