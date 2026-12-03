import React, { useState } from 'react'

const App = () => {
  const Images =
  ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDMmRAHMHl0dRswShP20zwDR73Gb20I-lB1BOcSCbnEA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu8uqaQzcDT_pH1sc5NF9xoM-_nTLJEK8-kgiLa_Gaog&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNiq8rsz5vrKXU0dK3cWNOpz5IC_RB2IdE--8kY47wNg&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2MdpxQICPOfFyHOToTqzCzZw5DlWK3IvM5f-MAxbQ9A&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5RItnVLB8hNTHfKd3e9OORne0pPfnT3rBhi47qnaBFg&s=10"]

    const[currentIndex,setcurrentIndex] =useState(0)

    function handleNext(){
      setcurrentIndex((currentIndex + 1)%Images.length)
    }

    function handlePrev(){
      setcurrentIndex((currentIndex - 1+Images.length)%Images.length)
    }

    
  return (
    <div>
      <img src={Images[currentIndex]} height={'400px'} width={'500px'} />
      <br />
      <button onClick={handlePrev}>Prev</button>
      <button onClick={handleNext}>Next</button>
    </div>
  )
}

export default App
