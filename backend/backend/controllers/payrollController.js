const Payroll = require("../models/Payroll");

const Notification =
require("../models/Notification");





// ADD PAYROLL


exports.addPayroll = async(req,res)=>{


try{



console.log("PAYROLL DATA:",req.body);





const basic =
Number(req.body.basic) || 0;



const allowance =
Number(req.body.allowance) || 0;



const deduction =
Number(req.body.deduction) || 0;






const netSalary =
basic + allowance - deduction;








const payroll =
new Payroll({


employeeName:req.body.employeeName,


month:req.body.month,


basic,


allowance,


deduction,


netSalary,


status:req.body.status || "Pending"



});







await payroll.save();








// NOTIFICATION


await Notification.create({


title:"Payroll Created",


message:

`Payroll generated for ${payroll.employeeName}`,


type:"Payroll",


read:false


});








res.status(201).json({


message:"Payroll saved",


payroll


});



}



catch(error){



console.log(
"PAYROLL ERROR:",
error
);



res.status(500).json({


message:error.message


});



}



};















// GET PAYROLL



exports.getPayroll = async(req,res)=>{



try{



const payroll =

await Payroll.find()

.sort({

createdAt:-1

});






res.json(payroll);



}



catch(error){



res.status(500).json({


message:error.message


});



}



};











// UPDATE STATUS



exports.updatePayroll = async(req,res)=>{



try{



const payroll =

await Payroll.findById(
req.params.id
);







if(!payroll){



return res.status(404).json({


message:"Payroll not found"


});


}








payroll.status =
req.body.status;






await payroll.save();









// NOTIFICATION


await Notification.create({


title:"Payroll Updated",


message:

`${payroll.employeeName}'s payroll status changed to ${payroll.status}`,


type:"Payroll",


read:false


});








res.json(payroll);




}



catch(error){



res.status(500).json({


message:error.message


});



}



};











// DELETE PAYROLL



exports.deletePayroll = async(req,res)=>{



try{



const payroll =

await Payroll.findById(
req.params.id
);







if(!payroll){



return res.status(404).json({


message:"Payroll not found"


});



}








await Payroll.findByIdAndDelete(
req.params.id
);






// NOTIFICATION


await Notification.create({


title:"Payroll Deleted",


message:

`${payroll.employeeName}'s payroll was deleted`,


type:"Payroll",


read:false


});







res.json({


message:"Payroll deleted"


});



}



catch(error){



console.log(
"DELETE ERROR",
error
);



res.status(500).json({


message:error.message


});



}



};