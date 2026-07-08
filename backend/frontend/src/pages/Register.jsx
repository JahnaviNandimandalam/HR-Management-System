import {Link} from "react-router-dom";
import {Mail, Lock, User} from "lucide-react";
import {useState} from "react";
import api from "../api/api";
import showToast from "../utils/toast";


function Register(){


const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");



const handleRegister = async()=>{


try{


const response = await api.post("api/auth/register",{

name,
email,
password

});


	showToast(response.data.message, "success");


setName("");
setEmail("");
setPassword("");


}
catch(error){

		console.log(error);
		showToast(JSON.stringify(error.response?.data || error.message), "error");

}

};





return(

<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center p-6">


<div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-300 rounded-full blur-3xl opacity-30"></div>





<div className="relative bg-white/90 backdrop-blur-xl shadow-2xl rounded-3xl w-full max-w-md p-10">





<div className="text-center">


<div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-3xl shadow-lg">

+

</div>



<h1 className="text-3xl font-bold mt-5 text-slate-900">

Create Account

</h1>



<p className="text-gray-500 mt-2">

Join HR Portal today

</p>



</div>








<div className="mt-8 space-y-4">






<div className="flex items-center border rounded-xl p-3 bg-white">


<User className="text-blue-600"/>


<input

className="ml-3 outline-none w-full"

placeholder="Full Name"

value={name}

onChange={(e)=>setName(e.target.value)}

/>


</div>








<div className="flex items-center border rounded-xl p-3 bg-white">


<Mail className="text-blue-600"/>


<input

className="ml-3 outline-none w-full"

placeholder="Email address"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>


</div>







<div className="flex items-center border rounded-xl p-3 bg-white">


<Lock className="text-blue-600"/>


<input

type="password"

className="ml-3 outline-none w-full"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>


</div>








<button

onClick={handleRegister}

className="w-full mt-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] transition">


Create Account


</button>






</div>







<p className="text-center text-gray-500 mt-6">


Already have an account?


<Link to="/login">

<span className="text-blue-600 ml-1 font-semibold">

Login

</span>

</Link>


</p>







</div>


</div>


)

}


export default Register;