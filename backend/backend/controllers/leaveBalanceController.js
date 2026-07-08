const LeaveBalance = require("../models/LeaveBalance");


// ADD BALANCE

exports.addBalance = async(req,res)=>{

try{


const balance =
await LeaveBalance.create(req.body);


res.status(201).json(balance);


}
catch(error){

res.status(500).json({
message:error.message
});


}

};




// GET ALL


exports.getBalances = async(req,res)=>{

try{


const data =
await LeaveBalance.find()
.sort({createdAt:-1});


res.json(data);


}
catch(error){

res.status(500).json({
message:error.message
});


}

};




// DELETE


exports.deleteBalance = async(req,res)=>{


try{


await LeaveBalance.findByIdAndDelete(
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