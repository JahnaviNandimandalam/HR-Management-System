const express=require("express");

const router=express.Router();


const {

addProfile,
getProfiles,
updateProfile,
deleteProfile

}=require("../controllers/profileController");




router.post(
"/add",
addProfile
);


router.get(
"/",
getProfiles
);



router.put(
"/update/:id",
updateProfile
);



router.delete(
"/delete/:id",
deleteProfile
);



module.exports=router;