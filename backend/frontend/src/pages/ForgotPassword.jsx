import { useState } from "react";
import axios from "axios";


function ForgotPassword(){


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const [message,setMessage]=useState("");




const updatePassword=async()=>{


try{


const res=await axios.put(

"http://localhost:5000/api/auth/reset-password",

{

email,

newPassword:password

}

);



setMessage(res.data.message);


}
catch(error){

setMessage(
error.response?.data?.message ||
"Error"
);

}


};




return(


<div className="min-h-screen flex items-center justify-center bg-slate-100">


<div className="bg-white p-8 rounded-3xl shadow w-96">


<h1 className="text-2xl font-bold">

Reset Password

</h1>



<input

className="border p-3 rounded-xl w-full mt-5"

placeholder="Email"

onChange={(e)=>setEmail(e.target.value)}

/>



<input

type="password"

className="border p-3 rounded-xl w-full mt-4"

placeholder="New Password"

onChange={(e)=>setPassword(e.target.value)}

/>




<button

onClick={updatePassword}

className="bg-blue-600 text-white w-full mt-5 p-3 rounded-xl"

>

Update Password

</button>



<p className="mt-4 text-center">

{message}

</p>



</div>


</div>


)


}


export default ForgotPassword;