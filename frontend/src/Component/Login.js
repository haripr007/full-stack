import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("");
  const navigate = useNavigate();


  const api = process.env.REACT_APP_URL;

  const handlesubmit = (e) => {
    e.preventDefault();
    const data = { email, password };

    axios.post(`${api}login/`, data)
      .then((response)=>{
        const msg=response.data.message
        if(msg==="login Successfully"){
          navigate('/home',{state:{email}})
        }
        else{
          setMessage(response.data.message);
        setEmail("");
        setPassword("");
        }
        
      })
      .catch((error)=>{
        setMessage(error.message);
      
      })
    
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Login</h1>

        <form onSubmit={handlesubmit}>
          <label>Email</label>
          <input 
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input 
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button className="btn">Log In</button>

          {message && <p className="msg">{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default Login;