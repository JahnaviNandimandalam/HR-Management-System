const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();



// middleware

app.use(cors());
app.use(express.json());



// routes

const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const leaveRoutes = require("./routes/leaveRoutes");
console.log("leaveRoutes =", leaveRoutes);
const payrollRoutes = require("./routes/payrollRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const leavePolicyRoutes = require("./routes/leavePolicyRoutes");


// ADD THIS
const leaveBalanceRoutes =
require("./routes/leaveBalanceRoutes");
const holidayRoutes =
require("./routes/holidayRoutes");
const notificationRoutes =
require("./routes/notificationRoutes");
const profileRoutes =
require("./routes/profileRoutes");







app.use(
"/api/auth",
authRoutes
);



app.use(
"/api/employees",
employeeRoutes
);



app.use(
"/api/attendance",
attendanceRoutes
);



// middleware
app.use(cors());
app.use(express.json());

// Logger (move here)
app.use((req, res, next) => {
  console.log(req.method, req.originalUrl);
  next();
});

// routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/payroll", payrollRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/leavebalance", leaveBalanceRoutes);
app.use("/api/holidays", holidayRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/profiles", profileRoutes);
app.use("/api/leavepolicy", leavePolicyRoutes);
app.use(
"/api/payroll",
payrollRoutes
);



app.use(
"/api/settings",
settingsRoutes
);



app.use(
"/api/departments",
departmentRoutes
);




// ADD THIS

app.use(
"/api/leavebalance",
leaveBalanceRoutes
);
console.log("Leave balance route loaded");
app.use(
"/api/holidays",
holidayRoutes
);
app.use(
"/api/notifications",
notificationRoutes
);
app.use(
"/api/profiles",
profileRoutes
);






// MongoDB


mongoose.connect(process.env.MONGO_URI)

.then(()=>{

console.log(
"MongoDB connected successfully"
);

})

.catch((err)=>{

console.log(
"MongoDB connection error:",
err
);

});








// server

app.listen(5000,()=>{


console.log(
"Server running on port 5000"
);


});