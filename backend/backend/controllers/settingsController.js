const Settings = require("../models/Settings");



exports.addSettings = async(req,res)=>{


try{


const settings =
await Settings.findOneAndUpdate(

{},

req.body,

{
new:true,
upsert:true
}

);


res.json({

message:"Settings saved",

settings

});


}
catch(error){


res.status(500).json({

message:error.message

});


}


};





exports.getSettings = async(req,res)=>{


try{


const settings =
await Settings.findOne();


res.json(settings);



}
catch(error){


res.status(500).json({

message:error.message

});


}


};