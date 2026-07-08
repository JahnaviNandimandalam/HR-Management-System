const mongoose = require("mongoose");


const employeeProfileSchema =
new mongoose.Schema({

employeeId:String,

name:String,

email:String,

phone:String,

department:String,

designation:String,

joiningDate:String,


documents:[

{

name:String,

url:String

}

]


},
{
timestamps:true
});


module.exports =
mongoose.model(
"EmployeeProfile",
employeeProfileSchema
);