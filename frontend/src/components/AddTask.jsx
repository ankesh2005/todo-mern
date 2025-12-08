import React, { useState } from "react";
import "../style/AddTask.css";
import { useNavigate } from "react-router-dom";

const AddTask = () => {
  const [taskData, setTaskData] = useState({});

  const navigate=useNavigate();

  const handleAddTask=async(e)=>{
    e.preventDefault();
    let result=await fetch('http://localhost:3000/add-task',{
      method:'POST',
      body:JSON.stringify(taskData),
      credentials:'include',
      headers:{
        'Content-Type':'application/json'
      }
    })

    result=await result.json()
    if(result.success){
      navigate("/")
    }else{
      alert("try after sometime")
    }
  }
  return (
    <div className="container">
      <h1>Add New Task</h1>
      <form onSubmit={handleAddTask} >

        <label htmlFor="title">Title</label>
        <input onChange={(e)=>{setTaskData({...taskData,title:e.target.value})}} type="text" name="title" placeholder="Enter task Title" />


        <label htmlFor="description">Description</label>
        <textarea
        onChange={(e)=>{setTaskData({...taskData,description:e.target.value})}}
          rows={4}
          name="description"
          placeholder="Enter task description"
        ></textarea>


        <button type="submit" className="submit"> Add New Task</button>
      </form>
    </div>
  );
};

export default AddTask;
