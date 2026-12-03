import React,{useReducer} from 'react'

const App = () => {
    const initialState = 0
    function reducer(state,action){
        switch (action.type) {
            case 'add':
                return state+1
            case 'sub':
                return state-1
            case 'mul':
                return state*2
            case 'reset':
                return initialState
            default:
                return state
        }
    }
    const [state,dispatch] = useReducer(reducer,initialState)

  return (
    <div>
      <h1>{state}</h1>
      <button onClick={()=>dispatch({type:"add"})}>Add</button>
      <button onClick={()=>dispatch({type:"sub"})}>Sub</button>
      <button onClick={()=>dispatch({type:"mul"})}>Mul</button>
      <button onClick={()=>dispatch({type:"reset"})}>Reset</button>

    </div>
  )
}

export default App
