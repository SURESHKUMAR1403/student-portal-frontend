import image from "./image/Login.jpg"
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa";

function Login(){
     const [registerno,setregisterno]=useState("");
      const [dob,setdob]=useState("");
      const navigate=useNavigate();
      const Loginhandling=async()=>{
        const login={registerno,dob}
        try {
            const response=await axios.post("http://localhost:8080/Login",login);
            console.log(response.data);
            if(response.data==="login successful"){
                alert("Login successful");
                navigate("/Home");
                sessionStorage.setItem('registerno',registerno);
            }
            else{
                alert("Login failed");
                navigate("/Register");
            }
            
        } catch (error) {
            alert("backend is not connected");
            
        }
    }
    return(<div className="row">
        <div className="col-6">
<img src={image }width="400px"height="400px" style={{marginLeft:"100px", marginTop:"110px"}} alt="" />
        </div>
        <div className="col-6">
<div className="form-group shadow p-3 border border-primary rounded" style={{width:"400px",marginTop:"150px"}}>
    <p className="h4 text-center mt-6">Result Login</p>   
<div className="position-relative">Register no<input value={registerno} onChange={(event)=>setregisterno(event.target.value)} className="form-control mt-2" type="text" placeholder="Enter your Registerno"/>
<FaUser  className="position-absolute"
              style={{
                right: "10px",
                top: "70%",
                transform: "translateY(-50%)",
                pointerEvents: "none",
                color: "#6c757d",
              }}/></div><br />
DOB<input value={dob} onChange={(event)=>setdob(event.target.value)} className="form-control mt-2" type="date" placeholder="Enter your Date Of Birth"/>

<button className="btn btn-primary w-100 mt-3" onClick={Loginhandling} >Login</button>
<p className="mt-3 text-center">Do not have account?<Link to="/Register" className="btn btn-outline-success ms-2">Register</Link></p>
</div>
        </div>

    </div>)
}
export default Login;