import React from 'react'
import{BrowserRouter,Routes,Route} from 'react-router-dom'
import Signup from './Firebase Auth/Signup'
import Home from './Firebase Auth/Home'
import Login from './Firebase Auth/Login'

const App = () => {
  return (
    <div>
      <BrowserRouter>
       <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/login' element={<Login/>} />
        <Route path='/home' element={<Home/>}/>
       </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
