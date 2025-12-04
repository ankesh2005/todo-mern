import React, { useEffect, useState } from "react";
import '../style/List.css'
import { Link } from "react-router-dom";

const List = () => {
  const [taskData, setTaskData] = useState([]);

  const getListData = async () => {
    let list = await fetch("http://localhost:3000/tasks");
    list = await list.json();
    console.log(list);
    if (list.success) {
      setTaskData(list.result);
    }
  };

  const deleteTask=async(id)=>{
    let list=await fetch('http://localhost:3000/delete/'+id,{method:'DELETE'});
    list = await list.json();
    console.log(list);
    if (list.success) {
      getListData();
    }
  }

  useEffect(() => {
    getListData();
  }, []);

  return (
    <div>
      <h1>To Do List</h1>
      <ul className="task-list">
        <li className="list-header">S.No</li>
        <li className="list-header">Title</li>
        <li className="list-header">Description</li>
        <li className="list-header">Action</li>
        {taskData &&
          taskData.map((item, index) => (
              <React.Fragment key={item._id}>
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
