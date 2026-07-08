import {
useEffect,
useState
} from "react";


import axios from "axios";
import showToast from "../utils/toast";



function Profile(){


const [profiles,setProfiles]=useState([]);


const [form,setForm]=useState({

name:"",
email:"",
phone:"",
department:"",
designation:"",
joiningDate:""

});




useEffect(()=>{

load();

},[]);




const load=async()=>{


const res =
await axios.get(
"http://localhost:5000/api/profiles"
);


setProfiles(res.data);


};





const save=async()=>{


const res =
await axios.post(

"http://localhost:5000/api/profiles/add",

form

);


		setProfiles([
			res.data,
			...profiles
		]);

		showToast("Profile Added", "success");



};






return(


<div className="p-8 bg-slate-100 min-h-screen">


<h1 className="text-4xl font-bold">

Employee Profile

</h1>



<div className="bg-white p-6 rounded-3xl mt-8">



<input

className="border p-3 m-2"

placeholder="Name"

onChange={
e=>setForm({
...form,
name:e.target.value
})
}

/>



<input

className="border p-3 m-2"

placeholder="Email"

onChange={
e=>setForm({
...form,
email:e.target.value
})
}

/>



<input

className="border p-3 m-2"

placeholder="Phone"

onChange={
e=>setForm({
...form,
phone:e.target.value
})
}

/>



<input

className="border p-3 m-2"

placeholder="Department"

onChange={
e=>setForm({
...form,
department:e.target.value
})
}

/>




<input

className="border p-3 m-2"

placeholder="Designation"

onChange={
e=>setForm({
...form,
designation:e.target.value
})
}

/>




<button

onClick={save}

className="bg-blue-600 text-white px-5 py-3 rounded"

>

Add Profile

</button>



</div>





<div className="grid md:grid-cols-3 gap-5 mt-8">


{

profiles.map(p=>(


<div

key={p._id}

className="bg-white p-6 rounded-3xl shadow"

>


<h2 className="text-xl font-bold">

{p.name}

</h2>


<p>

{p.email}

</p>


<p>

{p.department}

</p>


<p>

{p.designation}

</p>



</div>


))


}


</div>



</div>


)

}


export default Profile;