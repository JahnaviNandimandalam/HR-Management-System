import {
  Users,
  CalendarCheck,
  Clock,
  FileText,
  TrendingUp
} from "lucide-react";


function PreviewDashboard(){


return(

<div className="relative bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-7 border border-white">


{/* top bar */}

<div className="flex justify-between items-center mb-6">


<div>

<h1 className="text-2xl font-bold text-slate-900">
Dashboard
</h1>


<p className="text-sm text-gray-500">
Employee overview
</p>


</div>



<div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">

<span className="w-2 h-2 bg-green-500 rounded-full"></span>

Online

</div>


</div>





{/* Stats */}


<div className="grid grid-cols-2 gap-5">


<StatCard

icon={<Users/>}

title="Employees"

value="128"

color="bg-blue-100 text-blue-600"

/>



<StatCard

icon={<CalendarCheck/>}

title="Present Today"

value="98"

color="bg-green-100 text-green-600"

/>




<StatCard

icon={<Clock/>}

title="Late Arrivals"

value="8"

color="bg-orange-100 text-orange-600"

/>



<StatCard

icon={<FileText/>}

title="Leaves"

value="12"

color="bg-purple-100 text-purple-600"

/>



</div>





{/* Attendance */}


<div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">


<div className="flex justify-between">


<div>

<p className="opacity-80">
Today's Attendance
</p>


<h1 className="text-4xl font-bold mt-2">
09:00 AM
</h1>


</div>



<TrendingUp size={40}/>


</div>



<div className="mt-5 bg-white/20 rounded-xl p-3">


<div className="flex justify-between text-sm">

<span>
Check In
</span>


<span>
Checked In ✓
</span>


</div>


</div>



<button className="mt-5 bg-white text-blue-700 px-8 py-3 rounded-xl font-semibold w-full hover:bg-blue-50">


Check Out


</button>



</div>






{/* Leave balance */}


<div className="mt-6 bg-gray-50 rounded-2xl p-5">


<div className="flex justify-between mb-4">


<h2 className="font-bold text-lg">

Leave Balance

</h2>


<span className="text-blue-600 text-sm">

View All

</span>


</div>





<Progress

name="Casual Leave"

value="8 / 12"

width="70%"

/>



<Progress

name="Sick Leave"

value="5 / 10"

width="50%"

/>



<Progress

name="Earned Leave"

value="15 / 20"

width="80%"

/>



</div>





</div>


)

}





function StatCard({icon,title,value,color}){


return(

<div className="bg-white rounded-2xl shadow p-5 hover:-translate-y-1 transition">


<div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>

{icon}

</div>



<p className="text-gray-500 mt-4">

{title}

</p>


<h1 className="text-3xl font-bold text-slate-900">

{value}

</h1>



</div>


)

}





function Progress({name,value,width}){


return(

<div className="mb-5">


<div className="flex justify-between text-sm mb-2">

<span>
{name}
</span>

<span>
{value}
</span>

</div>



<div className="h-2 bg-gray-200 rounded-full">


<div

style={{width}}

className="h-2 bg-blue-600 rounded-full">

</div>


</div>


</div>

)

}



export default PreviewDashboard;