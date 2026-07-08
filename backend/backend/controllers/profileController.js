const EmployeeProfile =
require("../models/EmployeeProfile");




// ADD PROFILE

exports.addProfile =
async(req,res)=>{


try{


const profile =
await EmployeeProfile.create(req.body);


res.json(profile);


}

catch(error){


res.status(500).json({

message:error.message

});


}

};






// GET ALL


exports.getProfiles =
async(req,res)=>{


try{


const data =
await EmployeeProfile.find();


res.json(data);


}

catch(error){


res.status(500).json({

message:error.message

});


}


};






// UPDATE


exports.updateProfile =
async(req,res)=>{


try{


const profile =
await EmployeeProfile.findById(
req.params.id
);



Object.assign(
profile,
req.body
);



await profile.save();



res.json(profile);


}

catch(error){


res.status(500).json({

message:error.message

});


}


};






// DELETE


exports.deleteProfile =
async(req,res)=>{


try{


await EmployeeProfile.findByIdAndDelete(
req.params.id
);



res.json({

message:"Deleted"

});


}

catch(error){


res.status(500).json({

message:error.message

});


}



};