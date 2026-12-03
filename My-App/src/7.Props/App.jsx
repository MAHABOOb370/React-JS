import React from 'react'
import Child from './7.Props/Child'
const App = () => {
  const name = "Basha"
  const place = "Nandyal"

  function handleDark(){
    document.body.style.background = "black"
    document.body.style.color = "white"
  }


  return (
    <div>
      <Child
      name={name}
      place={place}
      dark={handleDark}/>
    </div>
  )
}

export default App
