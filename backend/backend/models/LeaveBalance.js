const mongoose = require("mongoose");


const leaveBalanceSchema = new mongoose.Schema({

employeeId:{
 type:String,
 required:true
},


employeeName:{
 type:String,
 required:true
},


department:{
 type:String
},


basicSalary:{
 type:Number,
 default:0
},


sickAllocated:{
 type:Number,
 default:0
},
sickUsed:{
 type:Number,
 default:0
},

casualAllocated:{
 type:Number,
 default:0
},


casualUsed:{
 type:Number,
 default:0
},


annualAllocated:{
 type:Number,
 default:0
},


annualUsed:{
 type:Number,
 default:0
},


maternityAllocated:{
 type:Number,
 default:0
},


maternityUsed:{
 type:Number,
 default:0
},


emergencyAllocated:{
 type:Number,
 default:0
},


emergencyUsed:{
 type:Number,
 default:0
},


usedLeave:{
 type:Number,
 default:0
},


createdAt:{
 type:Date,
 default:Date.now
}


});


module.exports =
mongoose.model("LeaveBalance",leaveBalanceSchema);