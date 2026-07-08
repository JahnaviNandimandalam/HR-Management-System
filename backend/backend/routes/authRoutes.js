const express = require("express");
const router = express.Router();


const {
register,
login,
resetPassword
}=require("../controllers/authController");



router.get("/",(req,res)=>{

res.send("Auth route working");

});



router.post("/register",register);


router.post("/login",login);
router.put("/reset-password", resetPassword);



module.exports = router;