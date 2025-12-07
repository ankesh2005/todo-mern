import React, { useState } from 'react'
import '../style/AddTask.css'
import { Link } from 'react-router-dom';

const Login = () => {
  const [userData,setUserData]=useState({
    name: "",
    email: "",
    password: "",
  });

    const handleLogin = async () => {
    let response = await fetch("http://localhost:3000/login", {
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
    }
  };

  return (
    <div className='container'>
      <h1>Login</h1>
     
      <label htmlFor="">Email</label>
      <input onChange={(event)=>setUserData({...userData,email:event.target.value})} value={userData.email} type="text" name='email' placeholder='enter user email' />
      <label  htmlFor="">Password</label>
      <input onChange={(event)=>setUserData({...userData,password:event.target.value})} value={userData.password} type="text" name='password' placeholder='enter user password'/>
      <button onClick={handleLogin} className='submit'>Login</button>
      <Link className='link' to="/signup">Signup</Link>
    </div>
  )
}

export default Login