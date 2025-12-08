import React, { useState, useEffect } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import "../style/NavBar.css";

const NavBar = () => {
  const [login, setLogin] = useState(localStorage.getItem("login"));

  const navigate=useNavigate()

  useEffect(() => {
    const handleStorageChange = () => {
      setLogin(localStorage.getItem("login"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  },[]);

  const logout = () => {
    localStorage.removeItem("login");
    setLogin(null)
    setTimeout(()=>{
      navigate('/login')
    },10)
  };

  return (
    <nav className="navbar">
      <div className="logo">To DO App</div>
      <ul className="nav-links">
        
        {login ? (
          <>
            <li>
              <Link to="/">List</Link>
            </li>
            <li>
              <Link to='/add'>Add Task</Link>
            </li>
          </>
        ) : null}
        <li>
          <Link to="/signup">SignUp</Link>
        </li>
        {login ? (
          <>
            <li>
              <Link onClick={logout}>Logout</Link>
            </li>
          </>
        ) : null}
      </ul>
    </nav>
  );
};

export default NavBar;
