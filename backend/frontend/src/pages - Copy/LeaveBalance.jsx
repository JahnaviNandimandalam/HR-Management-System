import React,{useEffect,useState} from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import {
Trash2,
User,
Calendar,
Zap,
Plus
} from "lucide-react";
import {useNavigate} from "react-router-dom";
import showToast from "../utils/toast";



function LeaveBalance(){


const navigate = useNavigate();


const [balances,setBalances]=useState([]);

const [filteredBalances,setFilteredBalances]=useState([]);

const [search,setSearch]=useState("");

const [selectedBalance,setSelectedBalance]=useState(null);



useEffect(()=>{

fetchBalances();

},[]);



useEffect(()=>{

const data =
balances.filter(b=>

(b.employeeName || "")
.toLowerCase()
.includes(search.toLowerCase())

);


setFilteredBalances(data);


},[search,balances]);





const fetchBalances=async()=>{


try{


const res =
await axios.get(
"http://localhost:5000/api/leavebalance"
);


setBalances(res.data || []);


}

catch(err){

console.log(err);

}


};






const deleteBalance=async(id)=>{





try{


await axios.delete(

`http://localhost:5000/api/leavebalance/${id}`

);



fetchBalances();


}

catch(err){

console.log(err);

}


};








const deleteBalanceNow = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/api/leavebalance/${id}`);
    fetchBalances();
    showToast("Leave balance record deleted", "success");
  } catch (err) {
    console.log(err);
    showToast("Failed to delete record", "error");
  }
};

const getTotalLeaves=(bal)=>{


return (

Number(bal.casualAllocated || 0) -
Number(bal.casualUsed || 0)

+

Number(bal.sickAllocated || 0) -
Number(bal.sickUsed || 0)

+

Number(bal.annualAllocated || 0) -
Number(bal.annualUsed || 0)

+

Number(bal.maternityAllocated || 0) -
Number(bal.maternityUsed || 0)

);


};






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
ml-64
flex-1
p-8
overflow-y-auto
">



<div className="flex justify-between items-center mb-8">


<div>

<h1 className="text-5xl font-bold">

Leave Balance

</h1>


<p className="text-gray-300 mt-2">

Employee leave tracking

</p>


</div>





<button

onClick={()=>navigate("/add-leave-balance")}

className="
bg-gradient-to-r
from-violet-600
to-purple-700
px-6
py-3
rounded-xl
font-bold
flex
gap-2
items-center
"

>

<Plus size={20}/>

Add Balance

</button>



</div>








<input

placeholder="Search employee..."

value={search}

onChange={e=>setSearch(e.target.value)}

className="
w-full
mb-8
bg-black/40
border
border-purple-500/40
p-4
rounded-xl
text-white
"

/>









<div className="
grid
grid-cols-1
md:grid-cols-2
lg:grid-cols-3
gap-6
">



{filteredBalances.map(bal=>(



<div

key={bal._id}

onClick={()=>setSelectedBalance(bal)}

className="
bg-black/40
backdrop-blur-xl
rounded-3xl
border
border-purple-500/30
p-6
cursor-pointer
hover:scale-105
transition
"

>



<div className="
flex
justify-between
mb-4
">


<div className="
w-12
h-12
rounded-full
bg-gradient-to-r
from-violet-500
to-fuchsia-500
flex
items-center
justify-center
font-bold
">


{
(bal.employeeName || "E")
.charAt(0)
.toUpperCase()
}


</div>




<button

onClick={(e)=>{

e.stopPropagation();

deleteBalanceNow(bal._id);

}}

>

<Trash2 
className="text-red-400"
/>


</button>



</div>






<h2 className="text-xl font-bold">

{bal.employeeName || "Unknown"}

</h2>



<p className="text-purple-400">

ID:
{bal.employeeId || "-"}

</p>







<div className="mt-4 space-y-3">


<p>

<Zap size={16}
className="inline text-yellow-400"
/>

 Total:

{" "}

<b>

{getTotalLeaves(bal)}

</b>

days

</p>





<div className="
grid
grid-cols-2
gap-2
text-sm
">


<div className="bg-white/10 p-3 rounded">

Sick:

{
Number(bal.sickAllocated || 0)
-
Number(bal.sickUsed || 0)
}

</div>



<div className="bg-white/10 p-3 rounded">

Casual:

{
Number(bal.casualAllocated || 0)
-
Number(bal.casualUsed || 0)
}

</div>





<div className="bg-white/10 p-3 rounded">

Annual:

{
Number(bal.annualAllocated || 0)
-
Number(bal.annualUsed || 0)
}

</div>




<div className="bg-white/10 p-3 rounded">

Maternity:

{
Number(bal.maternityAllocated || 0)
-
Number(bal.maternityUsed || 0)
}

</div>



</div>


</div>





</div>


))}



</div>







</div>







{
selectedBalance &&

<div

className="
fixed
inset-0
bg-black/70
flex
items-center
justify-center
z-50
"

onClick={()=>setSelectedBalance(null)}

>



<div

className="
bg-gradient-to-br
from-slate-950
via-purple-950
to-black
p-8
rounded-3xl
w-full
max-w-xl
"

onClick={e=>e.stopPropagation()}

>



<h2 className="text-3xl font-bold mb-5">

{selectedBalance.employeeName}

</h2>




<p>
Employee ID:
{selectedBalance.employeeId}
</p>


<p className="mt-3">

Total Remaining:

<b>

{getTotalLeaves(selectedBalance)}

</b>

</p>




<button

onClick={()=>setSelectedBalance(null)}

className="
mt-6
bg-purple-600
px-6
py-3
rounded-xl
"

>

Close

</button>



</div>



</div>


}




</div>


)


}



export default LeaveBalance;