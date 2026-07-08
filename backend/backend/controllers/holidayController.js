const Holiday = require("../models/Holiday");




// ADD HOLIDAY

exports.addHoliday = async(req,res)=>{


try{


const holiday =
await Holiday.create(req.body);


res.status(201).json(holiday);


}

catch(error){


res.status(500).json({

message:error.message

});


}


};








// GET HOLIDAYS


exports.getHolidays = async(req,res)=>{


try{


const holidays =
await Holiday.find()
.sort({
date:1
});


res.json(holidays);


}

catch(error){


res.status(500).json({

message:error.message

});


}


};










// UPDATE HOLIDAY


exports.updateHoliday = async(req,res)=>{


try{


const holiday =
await Holiday.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);



res.json(holiday);



}

catch(error){


res.status(500).json({

message:error.message

});


}


};









// DELETE HOLIDAY


exports.deleteHoliday = async(req,res)=>{


try{


await Holiday.findByIdAndDelete(
req.params.id
);



res.json({

message:"Holiday deleted"

});


}

catch(error){


res.status(500).json({

message:error.message

});


}


};