import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
// import {First} from './Component/First';
// import Fir from './Component/First';
// import JavaScripts from './Component/Javascript';
// import Counter from './Component/Counter';
// import Register from './Component/Register';
// import Login from './Component/Login';
import Main from './Component/Main';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <First/> */}
    {/* <Fir/> */}
    {/* <JavaScripts/> */}
    {/* <Counter/> */}
    {/* <Register/> */}
    {/* <Login/> */}
    <Main/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
