const Notification =
require("../models/Notification");




// GET NOTIFICATIONS

exports.getNotifications = async(req,res)=>{


try{


const data =
await Notification.find()
.sort({
createdAt:-1
});


res.json(data);


}

catch(error){

res.status(500).json({
message:error.message
});

}


};






// READ NOTIFICATION


exports.readNotification = async(req,res)=>{


try{


const notification =
await Notification.findById(
req.params.id
);



if(!notification){

return res.status(404).json({
message:"Not found"
});

}



notification.read=true;


await notification.save();



res.json(notification);



}

catch(error){


res.status(500).json({
message:error.message
});


}



};


// DELETE NOTIFICATION
exports.deleteNotification = async (req, res) => {
	try {
		const notification = await Notification.findByIdAndDelete(req.params.id);

		if (!notification) {
			return res.status(404).json({ message: "Notification not found" });
		}

		res.json({ message: "Notification deleted" });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};
