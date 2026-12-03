import React, { useEffect, useState } from 'react'
import './App.css'

const App = () => {

  const[data,setData] = useState([])
  const[value,setValue] = useState("Deer")
  const[page,setPage] = useState(1)
  const[debouncesearch,setDeBouncesearch] = useState("")

  useEffect(()=>{
    fetch(`https://pixabay.com/api/?key=58032609-78de964c6d19601c8a2f09aa2&q=${debouncesearch}&image_type=photo&page=${page}&per_page=15`)
    .then(res=>res.json())
    .then(d=>setData(d.hits))
  },[debouncesearch,page])

  useEffect(()=>{
    const timer = setTimeout(() => {
      setDeBouncesearch(value)
    }, 3000);
    return ()=>clearTimeout(timer)
  },[value])


  function handleNext(){
    setPage((prev)=>prev+1)
  }

  function handlePrev(){
    setPage((prev)=>prev-1)
  }

  async function handleDownload(item) {
  try {
    const res = await fetch(item.largeImageURL)
    if (!res.ok) throw new Error('Download failed')
    const blob = await res.blob()
    const ext = blob.type.split('/')[1] || 'jpg'

    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pixabay-${item.id}.${ext}`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  } catch (err) {
    // Fallback: open the image so the user can save it manually
    window.open(item.largeImageURL, '_blank')
  }
}

  return (
    <div>
      <input value={value} onChange={(e)=>setValue(e.target.value)} placeholder='Search Image Here'/>
      <section>
        {
          data.map((item,index)=>{
            return(
              <img src={item.webformatURL}/>
            )
          })
        }
      </section>
      <section>
  {data.map((item) => (
    <div className="card" key={item.id}>
      <img src={item.webformatURL} alt={item.tags} />
      <button className="download-btn" onClick={() => handleDownload(item)}>
        ⬇ Download
      </button>
    </div>
  ))}
</section>
      <button onClick={handlePrev}>Prev</button>
      <span>{page}</span>
      <button onClick={handleNext}>Next</button>
    </div>
  )
}

export default App
