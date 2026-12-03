import React, { useCallback,useState } from 'react'
import Child from './8.Hooks/useCallback/Child'

const App = () => {
    const [add,setAdd] = useState(0)

    function handleAdd(){
        setAdd(add + 1)
    }
    const learning = useCallback(()=>{},[])
  return (
    <div>
      <h1>Add-{add}</h1>
      <button onClick={handleAdd}>Add</button>
      <Child learning={learning}/>
    </div>
  )
}

export default App
