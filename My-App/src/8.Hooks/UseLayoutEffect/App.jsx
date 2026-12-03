import React, { useLayoutEffect, useRef, useState } from 'react'

const App = () => {
    const [initialText,setInitialText] = useState("Besent Technologies")
    const boxRef = useRef()

    useLayoutEffect(()=>{
        console.log(boxRef.current.offsetWidth)

        if (boxRef.current.offsetWidth > 250){
            setInitialText("Maharaja Institute of Technologies")
        }
    },[])
    
  return (
    <div ref={boxRef} style={{width:'300px'}}>
      <h1>{initialText}</h1>
    </div>
  )
}

export default App
