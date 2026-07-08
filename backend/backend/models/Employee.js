const mongoose = require("mongoose");


const employeeSchema = new mongoose.Schema({

employeeId:{
type:String,
required:true,
unique:true
},

name:{
type:String,
required:true
},

email:{
type:String,
required:true
},

phone:{
type:String
},

department:{
type:String
},

designation:{
type:String
},

joiningDate:{
type:String
},

manager:{
type:String
},

active:{
type:Boolean,
default:true
}


});


module.exports = mongoose.model(
"Employee",
employeeSchema
);