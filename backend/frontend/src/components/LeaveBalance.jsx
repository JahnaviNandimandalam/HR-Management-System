import {useEffect,useState} from "react";
import axios from "axios";


function LeaveBalance(){


const [balances,setBalances]=useState([]);



useEffect(()=>{

getBalance();

},[]);




const getBalance=async()=>{


try{


const res =
await axios.get(
"http://localhost:5000/api/leavebalance"
);


setBalances(res.data);


}
catch(error){

console.log(error);

}


};





return(

<div className="min-h-screen bg-slate-100 p-8">


<h1 className="text-4xl font-bold">

Leave Balance Tracking

</h1>





<div className="grid md:grid-cols-2 gap-6 mt-8">



{

balances.map(item=>{
  const casualAllocated = Number(item.casualAllocated ?? item.casualLeave ?? 0);
  const casualUsed = Number(item.casualUsed ?? 0);
  const sickAllocated = Number(item.sickAllocated ?? item.sickLeave ?? 0);
  const sickUsed = Number(item.sickUsed ?? 0);
  const annualAllocated = Number(item.annualAllocated ?? item.annualLeave ?? 0);
  const annualUsed = Number(item.annualUsed ?? 0);
  const maternityAllocated = Number(item.maternityAllocated ?? item.maternityLeave ?? 0);
  const maternityUsed = Number(item.maternityUsed ?? 0);
  const emergencyAllocated = Number(item.emergencyAllocated ?? item.emergencyLeave ?? 0);
  const emergencyUsed = Number(item.emergencyUsed ?? 0);

  return (


<div

key={item._id}

className="bg-white p-6 rounded-3xl shadow"

>


<h2 className="text-xl font-bold">

{item.employeeName}

</h2>


<p>

Employee ID: {item.employeeId}

</p>





<h3 className="mt-5 font-bold">

Casual Leave

</h3>


<p>

Allocated:
{casualAllocated}

</p>


<p>

Used:
{casualUsed}

</p>


<p className="text-green-600 font-bold">

Remaining:
{
casualAllocated -
casualUsed
}

</p>







<h3 className="mt-5 font-bold">

Sick Leave

</h3>


<p>

Allocated:
{sickAllocated}

</p>


<p>

Used:
{sickUsed}

</p>


<p className="text-green-600 font-bold">

Remaining:
{
sickAllocated -
sickUsed
}

</p>





</div>


})


}


</div>





</div>

)

}


export default LeaveBalance;