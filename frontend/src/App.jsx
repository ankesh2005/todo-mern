import React from 'react'
import NavBar from './components/NavBar'
import {Route,Routes} from 'react-router-dom'
import AddTask from './components/AddTask'

const App = () => {
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route path='/' element={<h1>Task list</h1>}></Route>
        <Route path='/add' element={<AddTask/>}></Route>
      </Routes>
    </div>
  )
}

export default App