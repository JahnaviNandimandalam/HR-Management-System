  import {useState} from "react";
  import showToast from "../utils/toast";
import axios from "axios";
import {useNavigate} from "react-router-dom";


function AddLeaveBalance(){


const navigate = useNavigate();


const [form,setForm]=useState({

employeeId:"",
employeeName:"",
department:"",

sickAllocated:"",
sickUsed:"",

casualAllocated:"",
casualUsed:"",

annualAllocated:"",
annualUsed:"",

maternityAllocated:"",
maternityUsed:""

});




const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

};





const saveBalance=async()=>{


try{


await axios.post(

"http://localhost:5000/api/leavebalance/add",

form

);


  showToast("Leave Balance Added", "success");


navigate("/leavebalance");


}

catch(err){

console.log(err);

  showToast("Failed to save leave balance", "error");

}


};






return(


<div className="
min-h-screen
bg-gradient-to-br
from-black
via-purple-950
to-violet-900
p-8
text-white
">





<div className="
bg-black/40
border
border-purple-500/30
rounded-3xl
p-10
max-w-5xl
mx-auto
backdrop-blur-xl
">



<h1 className="
text-4xl
font-bold
mb-10
">

Add Leave Balance

</h1>





<div className="
grid
md:grid-cols-2
gap-6
">






<input
name="employeeId"
placeholder="Employee ID"
onChange={handleChange}
className="input"
/>




<input
name="employeeName"
placeholder="Employee Name"
onChange={handleChange}
className="input"
/>





<select
name="department"
onChange={handleChange}
className="input"
>

<option value="">
Select Department
</option>

<option>IT</option>
<option>HR</option>
<option>Finance</option>
<option>Sales</option>

</select>







</div>








<h2 className="text-2xl font-bold mt-10 mb-5">

Sick Leave

</h2>


<div className="grid md:grid-cols-2 gap-6">


<input
type="number"
name="sickAllocated"
placeholder="Allocated Sick Leave"
onChange={handleChange}
className="input"
/>


<input
type="number"
name="sickUsed"
placeholder="Used Sick Leave"
onChange={handleChange}
className="input"
/>


</div>








<h2 className="text-2xl font-bold mt-10 mb-5">

Casual Leave

</h2>


<div className="grid md:grid-cols-2 gap-6">


<input
type="number"
name="casualAllocated"
placeholder="Allocated Casual Leave"
onChange={handleChange}
className="input"
/>



<input
type="number"
name="casualUsed"
placeholder="Used Casual Leave"
onChange={handleChange}
className="input"
/>



</div>









<h2 className="text-2xl font-bold mt-10 mb-5">

Annual Leave

</h2>



<div className="grid md:grid-cols-2 gap-6">


<input
type="number"
name="annualAllocated"
placeholder="Allocated Annual Leave"
onChange={handleChange}
className="input"
/>


<input
type="number"
name="annualUsed"
placeholder="Used Annual Leave"
onChange={handleChange}
className="input"
/>



</div>









<h2 className="text-2xl font-bold mt-10 mb-5">

Maternity Leave

</h2>




<div className="grid md:grid-cols-2 gap-6">



<input
type="number"
name="maternityAllocated"
placeholder="Allocated Maternity Leave"
onChange={handleChange}
className="input"
/>




<input
type="number"
name="maternityUsed"
placeholder="Used Maternity Leave"
onChange={handleChange}
className="input"
/>




</div>







<button

onClick={saveBalance}

className="
mt-10
bg-gradient-to-r
from-violet-600
to-purple-700
px-10
py-4
rounded-2xl
font-bold
text-lg
hover:scale-105
transition
"

>


Save Balance


</button>




</div>





<style>{`

.input{

width:100%;
background:rgba(0,0,0,.5);
border:1px solid rgba(168,85,247,.4);
padding:16px;
border-radius:16px;
color:white;
outline:none;

}


.input::placeholder{

color:#9ca3af;

}


`}</style>




</div>


)


}


export default AddLeaveBalance;