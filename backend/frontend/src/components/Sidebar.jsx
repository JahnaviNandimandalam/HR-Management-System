import {

Home,
Users,
Calendar,
FileText,
Wallet,
CalendarDays,
IndianRupee,
BarChart3,
Settings,
Bell,


} from "lucide-react";


import {
useNavigate,
useLocation
} from "react-router-dom";




function Sidebar(){


const navigate=useNavigate();

const location=useLocation();





const menuItems=[


{
name:"Dashboard",
path:"/dashboard",
icon:Home
},


{
name:"Employees",
path:"/employees",
icon:Users
},



{
name:"Attendance",
path:"/attendance",
icon:Calendar
},



{
name:"Leaves",
path:"/leaves",
icon:FileText
},



{
name:"Leave Balance",
path:"/leavebalance",
icon:Wallet
},



{
name:"Holidays",
path:"/holidays",
icon:CalendarDays
},



{
name:"Payroll",
path:"/payroll",
icon:IndianRupee
},











{
name:"Reports",
path:"/reports",
icon:BarChart3
},




{
name:"Settings",
path:"/settings",
icon:Settings
}



];






return(

<div className="w-64 min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-black text-white p-6 border-r border-purple-500/20 fixed left-0 top-0 overflow-y-auto">

<div className="flex items-center gap-3 mb-8">
<div className="w-10 h-10 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center font-bold text-lg">
HR
</div>
<h1 className="text-2xl font-bold">HR Management</h1>
</div>

{

menuItems.map(item=>{

const Icon=item.icon;

return(

<button

key={item.name}

onClick={()=>navigate(item.path)}

className={`flex items-center gap-3 w-full p-3 rounded-xl mb-2 transition ${
location.pathname===item.path
?
"bg-gradient-to-r from-violet-600 to-purple-700 text-white shadow-lg"
:
"hover:bg-white/10 text-gray-300 hover:text-white"
}`}

>

<Icon size={22}/>

<span className="font-medium">

{item.name}

</span>

</button>

)

})

}

</div>

)


}



export default Sidebar;