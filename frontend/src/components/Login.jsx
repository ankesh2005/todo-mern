import React, { useState } from 'react'
import '../style/AddTask.css'
import { Link } from 'react-router-dom';

const SignUp = () => {
  const [userData,setUserData]=useState();
  return (
    <div className='container'>
      <h1>Login</h1>
     
      <label htmlFor="">Email</label>
      <input onChange={(event)=>setUserData({...userData,email:event.target.value})} type="text" name='email' placeholder='enter user email' />
      <label  htmlFor="">Password</label>
      <input onChange={(event)=>setUserData({...userData,password:event.target.value})} type="text" name='password' placeholder='enter user password'/>
      <button onClick={()=>console.log(userData)}>Login</button>
      <Link className='link' to="/signup">Signup</Link>
    </div>
  )
}

export default SignUp