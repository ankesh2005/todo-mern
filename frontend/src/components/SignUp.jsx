import React, { useState } from 'react'
import '../style/AddTask.css'
import { Link } from 'react-router-dom';
import '../App.css'

const SignUp = () => {
  const [userData,setUserData]=useState();
  return (
    <div className='container'>
      <h1>Sign Up</h1>
      <label htmlFor="">Name</label>
      <input onChange={(event)=>setUserData({...userData,name:event.target.value})} type="text" name='name' placeholder='enter user name'/>
      <label htmlFor="">Email</label>
      <input onChange={(event)=>setUserData({...userData,email:event.target.value})} type="text" name='email' placeholder='enter user email' />
      <label  htmlFor="">Password</label>
      <input onChange={(event)=>setUserData({...userData,password:event.target.value})} type="text" name='password' placeholder='enter user password'/>
      <button onClick={()=>console.log(userData)}>Signup</button>
      <Link className='link' to="/login">Login</Link>
    </div>
  )
}

export default SignUp