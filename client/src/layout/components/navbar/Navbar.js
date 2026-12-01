import React from 'react';
import {NavLink} from "react-router-dom";
import brandImg from "../../../assets/img/brand.png";
// import {AuthUtil} from "../../../../util/AuthUtil";
// import * as userActions from '../../../../redux/users/user.actions';
// import * as userReducer from '../../../../redux/users/user.reducer';
// import * as orderReducer from '../../../../redux/orders/order.reducer';
// import {useDispatch, useSelector} from "react-redux";

let Navbar=()=> {
  return (
    <React.Fragment>
           <nav className="navbar navbar-dark bg-dark navbar-expand-sm fixed-top">
               <div className="container-fluid">
                    <NavLink to="/" className="navbar-brand">
                        <img src={brandImg} alt="" width="130" height="30"/>
                    </NavLink>
                   <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                           data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false"
                           aria-label="Toggle navigation">
                       <span className="navbar-toggler-icon"/>
                   </button>
                   <div className="collapse navbar-collapse" id="navbarNav">
                       <ul className="navbar-nav mx-auto">
                           <li className="nav-item">
                               <NavLink to="/products/men" className="nav-link">Men's</NavLink>
                           </li>
                           <li className="nav-item">
                               <NavLink to="/products/kids" className="nav-link">Kids's</NavLink>
                           </li>
                           <li className="nav-item">
                               <NavLink to="/products/women" className="nav-link">Women's</NavLink>
                           </li>
                           <li className="nav-item">
                               <NavLink to="/products/men" className="nav-link">Kitchen</NavLink>
                           </li>
                           <li className="nav-item">
                               <NavLink to="/products/kids" className="nav-link">Electronics</NavLink>
                           </li>
                           <li className="nav-item">
                               <NavLink to="/products/women" className="nav-link">Plants</NavLink>
                           </li>
                       </ul>
                       <ul className="navbar-nav">
                           <li className="nav-item">
                               <NavLink to="/products/upload" className="nav-link">Upload</NavLink>
                           </li>
                           <li className="nav-item">
                               <NavLink to="/orders/cart" className="nav-link">
                                   <i className="fa fa-shopping-cart"/>
                                   <span className="badge badge-danger badge-pill"></span>
                               </NavLink>
                           </li>
                           <li className="nav-item">
                               <NavLink to="/orders/list" className="nav-link">Orders</NavLink>
                           </li>
                           <li className="nav-item">
                               <NavLink to="/users/login" className="nav-link">
                                   <i className="fa fa-sign-in-alt"/> Login</NavLink>
                           </li>
                           <li className="nav-item">
                               <NavLink to="/users/register" className="nav-link">
                                   <i className="fa fa-user-cog"/> Register</NavLink>
                           </li>
                           <li className="nav-item">
                               <NavLink to="/" className="nav-link">
                                   <i className="fa fa-sign-out-alt"/> LogOut</NavLink>
                           </li>
                       </ul>
                   </div>
               </div>
           </nav>
        </React.Fragment>
  );
}

export default Navbar;
