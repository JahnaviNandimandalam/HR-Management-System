const Department = require("../models/Department");




// CREATE

exports.addDepartment = async(req,res)=>{

try{

const department = await Department.create(req.body);


res.status(201).json({

message:"Department created",

department

});


}
catch(error){

res.status(500).json({

message:error.message

});

}

};






// GET ALL

exports.getDepartments = async(req,res)=>{


try{


const data = await Department.find();


res.json(data);


}

catch(error){


res.status(500).json({

message:error.message

});

}


};







// UPDATE

exports.updateDepartment = async(req,res)=>{


try{


const department =
await Department.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);



res.json(department);



}

catch(error){


res.status(500).json({

message:error.message

});

}


};









// DELETE


exports.deleteDepartment = async(req,res)=>{


try{


await Department.findByIdAndDelete(
req.params.id
);


res.json({

message:"Department deleted"

});


}

catch(error){


res.status(500).json({

message:error.message

});

}


};