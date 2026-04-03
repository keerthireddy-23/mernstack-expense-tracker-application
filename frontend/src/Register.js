import { useState } from "react";
import axios from "axios";

function Register() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleRegister = async () => {

    const res = await axios.post("http://127.0.0.1:5000/register", {
      name, email, password
    });

    alert(res.data);
  };

  return (
    <div style={{textAlign:"center", marginTop:"100px"}}>
      <h2>Register</h2>

      <input placeholder="Enter Name" onChange={(e)=>setName(e.target.value)} />
      <br/><br/>

      <input placeholder="Enter Email" onChange={(e)=>setEmail(e.target.value)} />
      <br/><br/>

      <input type="password" placeholder="Enter Password"
        onChange={(e)=>setPassword(e.target.value)} />
      <br/><br/>

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;
