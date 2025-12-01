import React, { useState } from 'react';
import axios from 'axios';
import './Register.css';  // <-- IMPORT THE CSS FILE
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [firstname,setFirstname] = useState("");
  const [lastname,setLastname] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [confirmpassword,setConfirmpassword] = useState("");
  const [regno,setRegno] = useState("");
  const [phoneno,setPhoneno] = useState("");
  const [address,setAddress] = useState("");
  const [Message,setMessage] = useState("");

  const api = process.env.REACT_APP_URL;
const navigate = useNavigate();
  const handlesubmit = (e) => {
    e.preventDefault();
    const data = {
      firstname,lastname,email,password,confirmpassword,phoneno,regno,address
    }

    axios.post(`${api}data/`,data)
      .then((response)=>{
        setMessage(response.data.Message)
        setFirstname("")
        setLastname("")
        setEmail("")
        setPassword("")
        setConfirmpassword("")
        setRegno("")
        setPhoneno("")
        setAddress("")
      })
      .catch((error)=>{
        setMessage(error.Message)
      });
  }
const handleLogin=()=>
  navigate('/log')
  return (
    <div className="register-container">
      <div className="register-card">
        <h1>Register</h1>

        <form onSubmit={handlesubmit}>

          <label>First Name</label>
          <input type="text" value={firstname} onChange={(e)=>setFirstname(e.target.value)} required/>

          <label>Last Name</label>
          <input type="text" value={lastname} onChange={(e)=>setLastname(e.target.value)} required/>

          <label>Email</label>
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>

          <label>Password</label>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required/>

          <label>Confirm Password</label>
          <input type="password" value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)} required/>

          <label>Register Number</label>
          <input type="text" value={regno} onChange={(e)=>setRegno(e.target.value)} required/>

          <label>Phone Number</label>
          <input type="text" value={phoneno} onChange={(e)=>setPhoneno(e.target.value)} required/>

          <label>Address</label>
          <input type="text" value={address} onChange={(e)=>setAddress(e.target.value)} required/>

          <button className="btn">Register</button>

          {Message && <p className="msg">{Message}</p>}
        </form>
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Register;