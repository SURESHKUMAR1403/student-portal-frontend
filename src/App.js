import Home from "./component/Home";
import Login from "./component/Login";
import Marks from "./component/Marks";
import Register from "./component/Register";
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Update from "./component/Update";

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/Register" element={<Register></Register>}></Route>
      <Route path="/marks" element={<Marks></Marks>}></Route>
      <Route path="/" element={<Login></Login>}></Route>
      <Route path="/Home" element={<Home></Home>}></Route>
      <Route path="/Update" element={<Update></Update>}></Route>
    </Routes>
    </BrowserRouter>
  )
}
export default App;
