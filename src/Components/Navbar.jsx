import React from "react";
import { useState } from "react";
import { Link } from "react-router";

export default function Navbar() {
 const [isLogin, setIsLogin] = useState(true);

// const user = {
//   name: "Plabon",
//   profile: "https://i.pravatar.cc/150?img=8",
// };
  

  return (
    <>
   <nav className="navbar d-flex justify-center-between align-items-center p-3">
    <Link to={'/'} className="mx-5 text-white fs-2 fw-bold">BlogSphere</Link>
    <div className="d-flex align-items-center">
      {!isLogin ? <Link to={'/login'}><button className="btn_sing mx-3">Sing in</button></Link> : (
        <div className="dropdown">
            <div className="avatar-container pointer rounded-circle overflow-hidden bg-info" data-bs-toggle='dropdown' aria-expanded='false' style={{width: '40px', height:'40px', cursor:'pointer'}}>
              <img className="img-fluid h-100 w-100" src="https://www.youtube.com/watch?v=KUFR0FUeFUw" style={{Object:'cover'}} alt="" />
            </div>
            <ul className="dropdown-menu dropdown-menu-end dropdown-menu-dark">
              <li><Link className="dropdown-item" to={'/dashboard'}>Dashboard</Link></li>
              <li><Link className="dropdown-item" to={'/profile/:id'}>Profile</Link></li>
              <li><a className="dropdown-item" style={{cursor:'pointer'}}>Sing Out</a></li>
            </ul>
         </div>
      )}
         
         
    </div>
   </nav>
   
   </>
  );
}