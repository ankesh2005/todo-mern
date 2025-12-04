import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateTask = () => {

  const  [taskData,setTaskData]=useState({});

  const navigate=useNavigate();

  const {id}=useParams()

  useEffect(()=>{
    getTask(id);
  },[])

  const getTask=async(id)=>{
    let task=await fetch("http://localhost:3000/task/"+id);
    task=await task.json();
    if(task.success){
      setTaskData(task.result)
    }
  }

  const handleSubmit=async (e)=>{
    e.preventDefault();
    console.log(taskData)
    let task=await fetch("http://localhost:3000/update-task",{
      method:'PUT',
      body:JSON.stringify(taskData),
      headers:{
        'content-type':'application/json'
      }
    });
    task=await task.json()
    if(task){
      navigate('/');
    }
  }

  return (
    <div className="container">
      <h1>Update Task</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input
          value={taskData.title}
          onChange={(e)=>setTaskData({...taskData,title:e.target.value})}
          type="text"
          name="title"
          placeholder="Enter task Title"
        />

        <label htmlFor="description">Description</label>
        <textarea
          value={taskData.description}
          onChange={(e)=>setTaskData({...taskData,description:e.target.value})}
          rows={4}
          name="description"
          placeholder="Enter task description"
        ></textarea>

        <button type="submit" className="submit">
          Update Task
        </button>
      </form>
    </div>
  );
};

export default UpdateTask;
