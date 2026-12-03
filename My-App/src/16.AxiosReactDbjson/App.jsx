import React from 'react'
import Home from './AxiosReactDbjson/Home'
import Create from './AxiosReactDbjson/Create'
import Read from './AxiosReactDbjson/Read'
import Update from './AxiosReactDbjson/Update'
import {BrowserRouter,Routes,Route} from 'react-router-dom'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/create' element={<Create/>}/>
        <Route path='/' element={<Home/>}/>
        <Route path='/read/:id' element={<Read/>}/>
        <Route path='/update/:id' element={<Update/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App