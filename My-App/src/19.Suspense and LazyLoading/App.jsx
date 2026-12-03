import React,{Suspense,lazy} from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from './18.Suspense and LazyLoading/Navbar'

const Home = lazy(()=> import('./18.Suspense and LazyLoading/Home'))
const About = lazy(()=> import('./18.Suspense and LazyLoading/About'))

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route
          path='/'
          element={
            <Suspense fallback={<h1>Loading.........</h1>}>
              <Home/>
            </Suspense>
          }
          />
          <Route
          path='/about'
          element={
            <Suspense fallback={<h1>Loading...........</h1>}>
              <About/>
            </Suspense>
          }
          />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
