import { useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
function Update(){
    const location=useLocation();
    const display=location.state?.display||{};

const id=display.id;
    const [registerno,setregisterno]=useState(""||display.registerno);
    const [studentname,setstudentname]=useState(""||display.studentname);
    const [department,setdepartment]=useState(""||display.department);
    const [semester,setsemester]=useState(""||display.semester);
    const [subjectcode,setsubjectcode]=useState(""||display.subjectcode);
    const [grade,setgrade]=useState(""||display.grade);
    const [result,setresult]=useState(""||display.result);

    const Sumbithandling=async()=>{
        const Mark={id,registerno,studentname,department,semester,subjectcode,grade,result}
        try {
            const response=await axios.put("http://localhost:8080/updatemarks",Mark);
            console.log(response.data);
            if(response.data){
                alert("Updated successful")
            }
            
        } catch (error) {
            alert("backend is not connected")
        }
    }
 return(
        <div className="form-group shadow p-3 border border-primary rounded" style={{width:"350px",marginTop:"70px",marginLeft:"500px"}}>
    <p className="h4 text-center mt-2">Mark Portal</p>
<input value={registerno} onChange={(event)=>setregisterno(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your Registerno"/>
<input value={studentname} onChange={(event)=>setstudentname(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your name"/>
<input value={department} onChange={(event)=>setdepartment(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your department"/>
<input value={semester} onChange={(event)=>setsemester(event.target.value)}  className="form-control mt-2" type="number" placeholder="Enter your semester"/>
<input value={subjectcode} onChange={(event)=>setsubjectcode(event.target.value)}  className="form-control mt-2" type="text" placeholder="Enter your subjectcode"/>
<input value={grade} onChange={(event)=>setgrade(event.target.value)} className="form-control mt-2" type="text" placeholder="Enter your grade"/>
<input value={result} onChange={(event)=>setresult(event.target.value)} className="form-control mt-2" type="text" placeholder="Enter your result"/>
<button className="btn btn-primary w-100 mt-3" onClick={Sumbithandling}>sumbit</button>
<Link to="/Home" className="btn btn-outline-success ms-2 mt-3" >Back</Link>

</div>
    )
}
export default Update;