const mongoose = require("mongoose");


const holidaySchema = new mongoose.Schema({

holidayName:{
type:String,
required:true
},


date:{
type:String,
required:true
},


description:{
type:String,
default:""
}


},
{
timestamps:true
});


module.exports =
mongoose.model(
"Holiday",
holidaySchema
);