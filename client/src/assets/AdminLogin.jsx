import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin(){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const handleLogin = async (e) =>{
e.preventDefault();

try{

const res = await axios.post(
"http://localhost:5000/api/admin/login",
{email,password}
);

localStorage.setItem("adminToken", res.data.token);

navigate("/admin/dashboard");

}catch{
alert("Invalid login");
}

};

return(
<div className="container mt-5">
<h3>Admin Login</h3>

<form onSubmit={handleLogin}>
<input className="form-control mb-2" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
<input className="form-control mb-2" type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
<button className="btn btn-dark">Login</button>
</form>

</div>
);
}

export default AdminLogin;