
import { useState } from "react";
import image from "./image/Reg.jpg"
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register(){
    const [registerno,setregisterno]=useState("");
    const [studentname,setstudentname]=useState("");
    const [dob,setdob]=useState("");
    const [department,setdepartment]=useState("");
    const [year,setyear]=useState("");
    const [collegename,setcollagename]=useState("");
     const navigate=useNavigate();
    

    const Registerhandling=async()=>{
        const register={registerno,studentname,dob,department,year,collegename}
        try {
            const response=await axios.post("http://localhost:8080/register",register);
            console.log(response.data);
            if(response.data){
                alert("register successful")
                navigate("/");
            }
            
        } catch (error) {
            alert("backend is not connected")
        }
    }
    return(<div className="row">
        <div className="col-6">
<img src={image }width="500px"height="500px" style={{marginLeft:"100px", marginTop:"130px"}} alt="" />
        </div>
        <div className="col-6">
<div className="form-group shadow p-3 border border-primary rounded" style={{width:"350px",marginTop:"150px"}}>
    <p className="h4 text-center mt-2">Employee Register</p>
<input value={registerno} onChange={(event)=>setregisterno(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your Registerno"/>
<input value={studentname} onChange={(event)=>setstudentname(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your name"/>
<input value={dob} onChange={(event)=>setdob(event.target.value)}  className="form-control mt-2" type="date" placeholder="Enter your date of birth"/>
<input value={department} onChange={(event)=>setdepartment(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your department"/>
<input value={year} onChange={(event)=>setyear(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your year"/>
<input value={collegename} onChange={(event)=>setcollagename(event.target.value)} className="form-control mt-2" type="text" placeholder="Enter your collegename"/>
<button className="btn btn-primary w-100 mt-3" onClick={Registerhandling}>Register</button>
<p className="mt-3 text-center">Do you have An Account?<Link to="/" className="btn btn-outline-success ms-2" >
    Login</Link></p>

</div>
        </div>

    </div>)
}
export default Register;
// private String registerno;
//     private String studentname;
//     private String dob;
//     private String department;
//     private String year;
//     private String collegename;