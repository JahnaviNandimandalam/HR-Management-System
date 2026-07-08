const express=require("express");

const router=express.Router();



const {

getNotifications,
readNotification

}=require("../controllers/notificationController");




router.get(
"/",
getNotifications
);



router.put(
"/read/:id",
readNotification
);


const { deleteNotification } = require("../controllers/notificationController");

router.delete(
	"/:id",
	deleteNotification
);




module.exports=router;