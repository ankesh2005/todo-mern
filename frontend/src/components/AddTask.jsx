import React from 'react'
import '../style/AddTask.css'
const AddTask = () => {
  return (
    <div className='container'>
      <h1>Add New Task</h1>
      <form action="/add-task" >
      <label htmlFor="title">Title</label>
      <input type="text" name='title' placeholder='Enter task Title'/>
      <label htmlFor="description">Description</label>
      <textarea rows={4} name="description" placeholder='Enter task description' ></textarea>
      <button className='submit'> Add New Task</button>
      </form>
    </div>
  )
}

export default AddTask