import React, { useState,useEffect } from "react";
import "../style/AddTask.css";
import { Link , useNavigate } from "react-router-dom";
import "../App.css";

const SignUp = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate=useNavigate()
   useEffect(()=>{
      if(localStorage.getItem('login')){
        navigate('/');
      }
    },[])

  const handleSignUp = async () => {
    let response = await fetch("http://localhost:3000/signup", {
      method: "POST",
      body: JSON.stringify(userData),
      headers: {
        "Content-type": "application/json",
      },
    });
    const result = await response.json();
    if (result) {
      console.log(result);
      setUserData({ name: "", email: "", password: "" });
      document.cookie="token="+result.token
      localStorage.setItem('login',userData.email)
      navigate("/")
    }
  };

  return (
    <div className="container">
      <h1>Sign Up</h1>
      <label htmlFor="">Name</label>
      <input
        onChange={(event) =>
          setUserData({ ...userData, name: event.target.value })
        }
        type="text"
        value={userData.name}
        name="name"
        placeholder="enter user name"
      />
      <label htmlFor="">Email</label>
      <input
        onChange={(event) =>
          setUserData({ ...userData, email: event.target.value })
        }
        type="text"
        value={userData.email}
        name="email"
        placeholder="enter user email"
      />
      <label htmlFor="">Password</label>
      <input
        onChange={(event) =>
          setUserData({ ...userData, password: event.target.value })
        }
        type="text"
        value={userData.password}
        name="password"
        placeholder="enter user password"
      />
      <button onClick={handleSignUp}>Signup</button>
      <Link className="link" to="/login">
        Login
      </Link>
    </div>
  );
};

export default SignUp;
