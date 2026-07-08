import React, {useEffect, useState} from "react";
import axios from "axios";
import showToast from "../utils/toast";
import Sidebar from "../components/Sidebar";
import {
CalendarDays,
CheckCircle,
XCircle,
Clock
} from "lucide-react";


function Leave(){


const [leaves,setLeaves]=useState([]);


const [form,setForm]=useState({

employeeId:"",
employeeName:"",
department:"",
leaveType:"",
fromDate:"",
toDate:"",
reason:""

});



const fetchLeaves=async()=>{

try{

const res =
await axios.get(
"http://localhost:5000/api/leaves"
);


setLeaves(res.data);


}

catch(error){

console.log(error);

}


};





useEffect(()=>{

fetchLeaves();

},[]);






const applyLeave=async()=>{


try{


	await axios.post(
	"http://localhost:5000/api/leaves/add",
	form
	)


	showToast("Leave applied", "success");


setForm({

employeeId:"",
employeeName:"",
department:"",
leaveType:"",
fromDate:"",
toDate:"",
reason:""

});


fetchLeaves();



}


catch (error) {

    console.log("Status:", error.response?.status);
    console.log("Response:", error.response?.data);
    console.log("Message:", error.response?.data?.message);

    showToast(
        error.response?.data?.message || "Failed to apply leave",
        "error"
    );

}


};








const updateStatus=async(id,status)=>{


try{


await axios.put(`http://localhost:5000/api/leaves/update/${id}`, { status });

    fetchLeaves();

    if (status === "Approved") showToast("Leave approved", "success");
    else if (status === "Rejected") showToast("Leave rejected", "success");
    else showToast("Leave status updated", "success");



}


catch(error){

console.log(error);

}



};







const pending = leaves.filter(l => l.status === "Pending").length;



const approved =
leaves.filter(
l=>l.status==="Approved"
).length;



const rejected =
leaves.filter(
l=>l.status==="Rejected"
).length;







return(


<div className="
h-screen
overflow-hidden
bg-gradient-to-br
from-black
via-purple-950
to-violet-900
text-white
flex
">


<Sidebar/>



<div className="
flex-1
ml-64
p-6
overflow-y-auto
">





<h1 className="
text-5xl
font-bold
mb-8
">

Leave Management

</h1>





{/* CARDS */}


<div className="
grid
md:grid-cols-4
gap-5
mb-8
">



<Card
title="Total"
value={leaves.length}
icon={<CalendarDays className="text-white" />}
/>



<Card
title="Pending"
value={pending}
icon={<Clock/>}
/>



<Card
title="Approved"
value={approved}
icon={<CheckCircle/>}
/>



<Card
title="Rejected"
value={rejected}
icon={<XCircle/>}
/>



</div>








{/* APPLY FORM */}



<div className="
bg-black/40
border
border-purple-500/30
rounded-3xl
p-6
mb-8
">


<h2 className="text-2xl font-bold mb-5">

Apply Leave

</h2>




<div className="
grid
md:grid-cols-2
gap-4
">





<input
placeholder="Employee ID"
value={form.employeeId}
onChange={
e=>setForm({
...form,
employeeId:e.target.value
})
}
className="
w-full
bg-black/50
text-white
border
border-purple-500/40
p-4
rounded-2xl
outline-none
placeholder-gray-400
"
/>





<input
placeholder="Employee Name"
value={form.employeeName}
onChange={
e=>setForm({
...form,
employeeName:e.target.value
})
}
className="
w-full
bg-black/50
text-white
border
border-purple-500/40
p-4
rounded-2xl
outline-none
placeholder-gray-400
"
/>





<select
value={form.department}
onChange={
e=>setForm({
...form,
department:e.target.value
})
}
className="
w-full
bg-black/50
text-white
border
border-purple-500/40
p-4
rounded-2xl
outline-none
placeholder-gray-400
"
>


<option value="">
Select Department
</option>

<option>
IT
</option>

<option>
HR
</option>

<option>
Finance
</option>

<option>
Sales
</option>


</select>







<select

value={form.leaveType}

onChange={
e=>setForm({
...form,
leaveType:e.target.value
})
}

className="
w-full
bg-black/50
text-white
border
border-purple-500/40
p-4
rounded-2xl
outline-none
placeholder-gray-400
"

>


<option value="">
  Select Leave Type
</option>

<option value="Sick Leave">
  Sick Leave
</option>

<option value="Casual Leave">
  Casual Leave
</option>

<option value="Annual Leave">
  Annual Leave
</option>

<option value="Emergency Leave">
  Emergency Leave
</option>

<option value="Maternity Leave">
  Maternity Leave
</option>
</select>






<input

type="date"

value={form.fromDate}

onChange={
e=>setForm({
...form,
fromDate:e.target.value
})
}

className="
w-full
bg-black/50
text-white
border
border-purple-500/40
p-4
rounded-2xl
outline-none
placeholder-gray-400
"

/>






<input

type="date"

value={form.toDate}

onChange={
e=>setForm({
...form,
toDate:e.target.value
})
}

className="
w-full
bg-black/50
text-white
border
border-purple-500/40
p-4
rounded-2xl
outline-none
placeholder-gray-400
"

/>







<textarea

placeholder="Reason"

value={form.reason}

onChange={
e=>setForm({
...form,
reason:e.target.value
})
}

className="input md:col-span-2"

/>





</div>






<button

onClick={applyLeave}

className="
mt-5
bg-gradient-to-r
from-violet-600
to-purple-700
px-8
py-3
rounded-xl
font-bold
"

>


Submit Leave


</button>



</div>








{/* TABLE */}




<div className="
bg-black/40
border
border-purple-500/30
rounded-3xl
p-6
">


<h2 className="text-2xl font-bold mb-5">

Leave Requests

</h2>




<table className="w-full">


<thead>

<tr className="text-gray-300">


<th>Employee</th>

<th>Department</th>

<th>Type</th>

<th>Date</th>

<th>Status</th>

<th>Action</th>


</tr>


</thead>





<tbody>


{

leaves.map(l=>(


<tr
key={l._id}
className="
border-t
border-white/10
">


<td className="p-4">

{l.employeeName}

</td>



<td>

{l.department}

</td>



<td>

{l.leaveType}

</td>



<td>

{new Date(l.fromDate).toLocaleDateString()}
-
{new Date(l.toDate).toLocaleDateString()}

</td>





<td>


<span className={

l.status==="Approved"
?
"text-green-400"
:
l.status==="Rejected"
?
"text-red-400"
:
"text-yellow-400"

}>


{l.status}


</span>


</td>




<td>


{
l.status==="Pending" &&

<div className="flex gap-2">


<button

onClick={()=>updateStatus(l._id,"Approved")}

className="
bg-green-600
px-3
py-2
rounded-lg
">

Approve

</button>




<button

onClick={()=>updateStatus(l._id,"Rejected")}

className="
bg-red-600
px-3
py-2
rounded-lg
">

Reject

</button>



</div>

}


</td>





</tr>


))


}




</tbody>


</table>


</div>





</div>

</div>


)

}





function Card({title,value,icon}){


return (

<div className="
bg-black/40
border
border-purple-500/30
rounded-3xl
p-5
flex
items-center
gap-4
">


<div className="
bg-purple-600
p-3
rounded-full
">

{icon}

</div>


<div>

<p className="text-gray-400">

{title}

</p>


<h1 className="text-3xl font-bold">

{value}

</h1>


</div>


</div>

)

}



export default Leave;