import Sidebar from "./Sidebar";
import {Outlet} from "react-router-dom";


function Layout(){

return(

<div className="flex min-h-screen bg-slate-100">


<Sidebar/>


<div className="flex-1">

<Outlet/>

</div>


</div>

)

}


export default Layout;