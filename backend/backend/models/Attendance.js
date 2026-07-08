const mongoose = require("mongoose");


const attendanceSchema = new mongoose.Schema({

employeeId:{
type:String,
required:true
},


date:{
type:String,
required:true
},


checkIn:{
type:String,
default:""
},


checkOut:{
type:String,
default:""
},


totalHours:{
type:String,
default:"0"
},


status: {
  type: String,
  enum: [
    "Present",
    "Absent",
    "Half Day",
    "Leave",
    "Work From Home"
  ],
  default: "Present"
}


},
{
timestamps:true
});


module.exports =
mongoose.model(
"Attendance",
attendanceSchema
);