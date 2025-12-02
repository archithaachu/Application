import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
//import App from './App';
import reportWebVitals from './reportWebVitals';
//import Fir from './Components/First';
//import First from './Components/First';
//import Counter from './Components/Counter';
//import Register from './Components/Register';
// import Login from './Components/Login';
//import Database from './Components/Database';
import Main from './Components/Main';
//import Home from './Components/Home';
// import Register from './Components/Register';
//import Javascript from './Components/Javascript';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <First /> */}
    {/* <Fir /> */}
    {/* <Javascript /> */}
    {/* <Counter /> */}
    {/* <Register /> */}
    {/* <Login /> */}
    <Main />
    {/* <Home /> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
