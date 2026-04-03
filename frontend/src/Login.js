import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5000/login", {
        email,
        password
      });

      if (res.data === "Success") {
        navigate("/dashboard");
      } else {
        alert(res.data); // shows exact message (User not found / Wrong password)
      }

    } catch (err) {
      console.error(err);
      alert("Server not reachable");
    }
  };

  return (
  <div className="container">
    <h2>Login</h2>

    <input
      type="email"
      placeholder="Enter Email"
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Enter Password"
      onChange={(e) => setPassword(e.target.value)}
    />

    <button onClick={handleLogin}>Login</button>

    <br /><br />

    <Link to="/register">
      <button style={{ backgroundColor: "blue" }}>
        Go to Register
      </button>
    </Link>
  </div>
);

}

export default Login;
