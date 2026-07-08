const mongoose = require("mongoose");


const leaveSchema = new mongoose.Schema({

employeeId:{
type:String,
required:true
},

employeeName:{
type:String,
required:true
},


department:{
type:String,
required:true
},


leaveType:{
type:String,
required:true
},


fromDate:{
type:Date,
required:true
},


toDate:{
type:Date,
required:true
},


reason:{
type:String
},


status:{
type:String,
default:"Pending"
},


createdAt:{
type:Date,
default:Date.now
}


});


module.exports =
mongoose.model("Leave",leaveSchema);