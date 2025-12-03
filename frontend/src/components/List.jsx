import React, { useEffect, useState } from "react";
import '../style/List.css'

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
        {taskData &&
          taskData.map((item, index) => (
              <>
                <li className="list-item">{index}</li>
                <li className="list-item">{item.title}</li>
                <li className="list-item">{item.description}</li>
              </>
            ))
          }
      </ul>
    </div>
  );
};

export default List;
