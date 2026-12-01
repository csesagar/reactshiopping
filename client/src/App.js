import './App.css';
import React from 'react';
import Navbar from './layout/components/navbar/Navbar';
import {BrowserRouter as Router , Route , Routes} from 'react-router-dom';
import Home from './layout/components/home/Home';

let App = ()=> {
  return (
    <React.Fragment>
       <Router>                    
         <Navbar/>
        <Routes><Route path="/" element={<Home />} /></Routes>
       </Router>
    </React.Fragment>
  );
}

export default App;
// it will create uselocation() error if we use it outside of Router    :- Router