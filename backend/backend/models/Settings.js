const mongoose = require("mongoose");


const settingsSchema = new mongoose.Schema(
{

companyName:{
type:String,
required:true
},

hrName:{
type:String,
required:true
},

email:{
type:String
},

phone:{
type:String
}

},
{
timestamps:true
}
);



module.exports = mongoose.model(
"Settings",
settingsSchema
);