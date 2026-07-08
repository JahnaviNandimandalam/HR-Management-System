function StatCard({title,value,icon}){


return(

<div className="bg-white rounded-xl shadow p-5">

<div className="flex justify-between">

<p className="text-gray-500">
{title}
</p>

{icon}

</div>


<h1 className="text-3xl font-bold mt-3">
{value}
</h1>


</div>

)

}


export default StatCard;