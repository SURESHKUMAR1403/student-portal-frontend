import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import image from "./image/Home.jpg"

function Home(){
    const registerno=sessionStorage.getItem('registerno');
    const [display,setdisplay]=useState([]);
    const navigate=useNavigate();
    const updatahandling=(display)=>{
        navigate("/Update",{state:{display}})

    }
    const [registernoandstudentname,setregiternoandstudentname]=useState([]);
    useEffect(()=>{
        if(registerno){
            displayAPI(registerno);
        }
        else{
            alert("error");
        }

    },[registerno])


    const displayAPI=async(registerno)=>{
        try {
            const response=await axios.get(`http://localhost:8080/displayMarks/${registerno}`)
            if(response.data.length===0){
                alert("your information not recorded");
            }
            setdisplay(response.data);
            setregiternoandstudentname(response.data[0]);
        } catch (error) {
            alert("backend is not connect");
        }
    }

    const deleteAPI=async(id)=>{
        try {
            const response=await axios.delete(`http://localhost:8080/deletemarks/${id}`)
            if(response.data==="Mark was deleted"){
                alert("mark is deleted");
                const updatedDisplay = display.filter(item => item.id !== id);
            setdisplay(updatedDisplay);
            setregiternoandstudentname(updatedDisplay);
            }else{
                alert("mark is not deleted");
            }
        } catch (error) {
            alert("backend is not connect");
        }
    }
    return(
        <div className="row">
            <div className="col-5">
<img src={image }width="500px"height="500px" style={{marginLeft:"100px", marginTop:"130px"}} alt="" />
            </div>
            <div className="col-6">
                <p className="text-primary h4 " style={{marginTop:"100px"}}>name:{registernoandstudentname?.studentname||"your information not be recorded"}</p>
                <p className="text-primary h4">registerno:{registernoandstudentname?.registerno||"your information not be recorded"}</p>
                <table className="table table-bordered table-primary border border-warning ">
                    <thead>
                        <tr>
                           <td> department</td>
                           <td>semester</td>
                           <td>subjectcode</td>
                           <td>grade</td>
                           <td>result</td>
                           <td>Update</td>
                           <td>Delete</td>
                        </tr>
                       
                    </thead>
                    <tbody>
                        {
                            display.map((display,index)=>(
                                <tr key={index}>
                                    <td>{display.department}</td>
                                    <td>{display.semester}</td>
                                    <td>{display.subjectcode}</td>
                                    <td>{display.grade}</td>
                                    <td>{display.result}</td>
                                    <td><button className="btn btn-success" onClick={()=>updatahandling(display)}>Edit</button></td>
                                    <td><button className="btn btn-danger" onClick={()=>deleteAPI(display.id)}>Remove</button></td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>

            </div>
            <div className="col-1">
                <Link to="/" className="btn btn-outline-danger mt-5">Logout</Link>

            </div>

            
        </div>
        
    )
}
export default Home;