const mongoose=require("mongoose");


const payrollSchema=new mongoose.Schema({


employeeName:String,

month:String,


basic:Number,

allowance:Number,

deduction:Number,


netSalary:Number,


status:String


},
{
timestamps:true
});


module.exports =
mongoose.model(
"Payroll",
payrollSchema
);