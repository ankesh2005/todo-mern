import React from 'react'
import NavBar from './components/NavBar'
import {Route,Routes} from 'react-router-dom'
import AddTask from './components/AddTask'
import List from './components/List'
import UpdateTask from './components/UpdateTask'

const App = () => {
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route path='/' element={<List/>}></Route>
        <Route path='/add' element={<AddTask/>}></Route>
        <Route path='/update/:id' element={<UpdateTask/>}></Route>
      </Routes>
    </div>
  )
}

export default App