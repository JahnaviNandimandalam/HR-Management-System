const User = require("../models/User");
const bcrypt = require("bcryptjs");




// REGISTER

exports.register = async(req,res)=>{

try{


const {name,email,password}=req.body;


const exists = await User.findOne({email});


if(exists){

return res.status(400).json({
message:"User already exists"
});

}



const hashedPassword = await bcrypt.hash(password,10);



const user = await User.create({

name,
email,
password:hashedPassword

});



res.status(201).json({

message:"Registration successful",
user

});


}
catch(error){

res.status(500).json({

message:error.message

});

}

};









// LOGIN


exports.login = async(req,res)=>{


try{


const {email,password}=req.body;



const user = await User.findOne({email});



if(!user){

return res.status(404).json({

message:"User not found"

});

}





const match = await bcrypt.compare(
password,
user.password
);




if(!match){

return res.status(400).json({

message:"Wrong password"

});

}





res.json({

message:"Login successful",
user

});



}
catch(error){

res.status(500).json({

message:error.message

});

}


};










// RESET PASSWORD


exports.resetPassword = async(req,res)=>{


try{


const {email,newPassword}=req.body;




const user = await User.findOne({email});




if(!user){

return res.status(404).json({

message:"User not found"

});

}




const hashedPassword = await bcrypt.hash(
newPassword,
10
);




user.password = hashedPassword;



await user.save();





res.json({

message:"Password updated successfully"

});




}
catch(error){


res.status(500).json({

message:error.message

});


}


};