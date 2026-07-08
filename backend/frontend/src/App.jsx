import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";


import Welcome from "./pages/Welcome.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import Employee from "./pages/Employee.jsx";
import Attendance from "./pages/Attendance.jsx";
import Leave from "./pages/Leave.jsx";
import Payroll from "./pages/Payroll.jsx";
import Reports from "./pages/Reports.jsx";
import Settings from "./pages/Settings.jsx";

import LeaveBalance from "./pages/LeaveBalance.jsx";
import AddLeaveBalance from "./pages/AddLeaveBalance.jsx";

import Holidays from "./pages/Holidays.jsx";
import Notifications from "./pages/Notifications.jsx";
import LeavePolicies from "./pages/LeavePolicies.jsx";



function App(){


return(


<BrowserRouter>


<Routes>



<Route
path="/"
element={<Welcome/>}
/>


<Route
path="/login"
element={<Login/>}
/>


<Route
path="/register"
element={<Register/>}
/>


<Route
path="/forgot"
element={<ForgotPassword/>}
/>


<Route
path="/dashboard"
element={<Dashboard/>}
/>


<Route
path="/employees"
element={<Employee/>}
/>


<Route
path="/attendance"
element={<Attendance/>}
/>


<Route
path="/leaves"
element={<Leave/>}
/>


<Route
path="/leavebalance"
element={<LeaveBalance/>}
/>


<Route
path="/add-leave-balance"
element={<AddLeaveBalance/>}
/>


<Route
path="/holidays"
element={<Holidays/>}
/>


<Route
path="/payroll"
element={<Payroll/>}
/>


<Route
path="/reports"
element={<Reports/>}
/>


<Route
path="/notifications"
element={<Notifications/>}
/>



<Route
path="/settings"
element={<Settings/>}
/>
<Route
  path="/settings/leave-policies"
  element={<LeavePolicies />}
/>



</Routes>


</BrowserRouter>


)

}


export default App;