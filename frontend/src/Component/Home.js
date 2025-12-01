
import React from "react";
import { Link, useLocation } from "react-router-dom";


const Home = () => {
    const location=useLocation();
    const email=location.state.email
  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Welcome to Our Portal</h1>
        <p>{email}</p>
        <p>Your one-stop solution for registration & authentication.</p>

    
      </div>
    </div>
  );
};



export default Home
