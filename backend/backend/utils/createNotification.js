const Notification = require("../models/Notification");


const createNotification = async(
title,
message,
type
)=>{


await Notification.create({

title,
message,
type

});


};


module.exports = createNotification;