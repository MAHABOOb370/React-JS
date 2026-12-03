import React, { createContext, useState } from 'react'
import Child100 from './8.Hooks/UseContext/Child100'

const DataContext = createContext()
const ThemeContext = createContext()
const App = () => {
    const name = 'Anil'
    const place = 'Gorantla'
    const [mode,setMode] = useState("light")

    function handleToggleTheme(){
        setMode(mode==="light" ? "dark" : "light")
    }
  return (
    <div>
      <DataContext.Provider value={{name,place}}>
        <ThemeContext.Provider value={{mode,handleToggleTheme}}>
            <Child100/>
        </ThemeContext.Provider>
      </DataContext.Provider>
    </div>
  )
}

export {DataContext,ThemeContext}
export default App
