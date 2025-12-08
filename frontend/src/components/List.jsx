import React, { useEffect, useState } from "react";
import '../style/List.css'
import { Link } from "react-router-dom";

const List = () => {
  const [taskData, setTaskData] = useState([]);
  const [selectedTask,setSelectedTask]=useState([]);

  const getListData = async () => {
    let list = await fetch("http://localhost:3000/tasks",{
      credentials:'include'
    });
    list = await list.json();
    if (list.success) {
      setTaskData(list.result);
    }
  };

  const deleteTask=async(id)=>{
    let list=await fetch('http://localhost:3000/delete/'+id,{method:'DELETE',credentials:'include'});
    list = await list.json();
    if (list.success) {
      getListData();
    }
  }

  useEffect(() => {
    getListData();
  }, []);

  const selectAll=(e)=>{
    if(e.target.checked){
      let items=taskData.map((item)=>(item._id))
      setSelectedTask(items)
    }else{
      setSelectedTask([])
    }

  }

  const selectSingleItem=(id)=>{
    if(selectedTask.includes(id)){
      let items=selectedTask.filter((item)=>item!=id);
      setSelectedTask(items)
    }else{
      setSelectedTask([id,...selectedTask]);
    }
  }

  const deleteMultiple=async()=>{
    let list=await fetch('http://localhost:3000/delete-multiple',{method:'DELETE',
      body:JSON.stringify(selectedTask),
      credentials:'include',
      headers:{
        'content-type':'application/json'
      }
    });
    list=await list.json();
    if(list.success){
      getListData();
    }else{
      alert("try after some time")
    }
  }

  return (
    <div className="list-container">
      <h1>To Do List</h1>
      <button className="delete-item delete-multiple" onClick={deleteMultiple}>Delete</button>
      <ul className="task-list">
        <li className="list-header"><input onChange={selectAll} type="checkbox" /></li>
        <li className="list-header">S.No</li>
        <li className="list-header">Title</li>
        <li className="list-header">Description</li>
        <li className="list-header">Action</li>
        {taskData &&
          taskData.map((item, index) => (
              <React.Fragment key={item._id}>
                <li className="list-item"><input onChange={()=>selectSingleItem(item._id)} checked={selectedTask.includes(item._id)} type="checkbox" /></li>
                <li className="list-item">{index}</li>
                <li className="list-item">{item.title}</li>
                <li className="list-item">{item.description}</li>
                <li className="list-item" style={{display:"flex", gap:5}}><button className="delete-item" onClick={()=>{
                  deleteTask(item._id)
                }}>Delete</button>
                <Link to={"/update/"+item._id} className="update-item">Update</Link>
                </li>
              </React.Fragment>
            ))
          }
      </ul>
    </div>
  );
};

export default List;
