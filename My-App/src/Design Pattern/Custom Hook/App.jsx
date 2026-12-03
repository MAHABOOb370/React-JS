import React from 'react'
import Child from './Design Pattern/Custom Hook/Child'
import useCounter from './Design Pattern/Custom Hook/useCounter'

const App = () => {
    const{count,handleAdd} = useCounter()
  return (
    <div>
      <h1>{count} Parent</h1>
      <button onClick={handleAdd}>Add</button>
      <Child/>
    </div>
  )
}

export default App
