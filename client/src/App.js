import './App.css';
import React from 'react';
import Navbar from './layout/components/navbar/Navbar';
import {BrowserRouter as Router } from 'react-router-dom';

let App = ()=> {
  return (
    <React.Fragment>
       <Router>
         <Navbar/>
       </Router>
    </React.Fragment>
  );
}

export default App;
