import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './14.React-Router/Home'
import About from './14.React-Router/About'
import Contact from './14.React-Router/Contact'
import Navbar from './14.React-Router/Navbar'

const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>

    </Routes>
    </BrowserRouter>
  )
}

export default App