
import { useState } from "react";
import image from "./image/marks.jpg"
import axios from "axios";
import { Link } from "react-router-dom";

function Marks(){
    const [registerno,setregisterno]=useState("");
    const [studentname,setstudentname]=useState("");
    const [department,setdepartment]=useState("");
    const [semester,setsemester]=useState("");
    const [subjectcode,setsubjectcode]=useState("");
    const [grade,setgrade]=useState("");
    const [result,setresult]=useState("");
     
    

    const Sumbithandling=async()=>{
        const Mark={registerno,studentname,department,semester,subjectcode,grade,result}
        try {
            const response=await axios.post("http://localhost:8080/marks",Mark);
            console.log(response.data);
            if(response.data){
                alert("Mark saved successful")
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
    <p className="h4 text-center mt-2">Mark Portal</p>
<input value={registerno} onChange={(event)=>setregisterno(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your Registerno"/>
<input value={studentname} onChange={(event)=>setstudentname(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your name"/>
<input value={department} onChange={(event)=>setdepartment(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your department"/>
<input value={semester} onChange={(event)=>setsemester(event.target.value)}  className="form-control mt-2" type="number" placeholder="Enter your semester"/>
<input value={subjectcode} onChange={(event)=>setsubjectcode(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your subjectcode"/>
<input value={grade} onChange={(event)=>setgrade(event.target.value)} className="form-control mt-2" type="text" placeholder="Enter your grade"/>
<input value={result} onChange={(event)=>setresult(event.target.value)} className="form-control mt-2" type="text" placeholder="Enter your result"/>
<button className="btn btn-primary w-100 mt-3" onClick={Sumbithandling}>sumbit</button>
<p className="mt-3 text-center">Do you have An Account?<Link to="/" className="btn btn-outline-success ms-2" >
    Login</Link></p>

</div>
        </div>

    </div>)
}
export default Marks;
// private String registerno;
//     private String studentname;
//     private String department;
//     private String semester;
//     private String subjectcode;
//     private String grade;
//     private String result;