import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Register from './Register';
import Login from './Login';
import Home from './Home';

const Main = () => {
  return (
    <BrowserRouter>
      <div className="navbar">
        
        <Link className="nav-link" to="/">Register</Link>
        <Link className="nav-link" to="/log">Login</Link>
        <Link className="nav-link" to="/home">Home</Link>
      </div>

      <div className="page-area">
        <Routes>
          
          <Route path="/" element={<Register/>}/>
          <Route path="/log" element={<Login/>}/>
          <Route path="/home" element={<Home/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default Main;