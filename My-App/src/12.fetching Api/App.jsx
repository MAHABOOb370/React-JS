import React, { useEffect, useState } from 'react'
import './App.scss'

const App = () => {
    const[data,setData] = useState([])
    const[value,setValue] = useState("")
    const[category,setCategory] = useState("")


    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
        .then(res=>res.json())            
        .then((d)=>setData(d))
    })
  return (
    <div className='App'>
        <input onChange={(e)=>setCategory(e.target.value)} type="text" placeholder='Search Product'/>
        <select name="" id="" onChange={(e)=>setCategory(e.target.value)}>
            <option value=""></option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="jewelery">Jewelery</option>
            <option value="electronics">Electronics</option>
            <option value="women's Clothing">Women's Clothing</option>
        </select>

        <section className='App-sub'>
            {
                data.filter((item,index)=>item.category.toLocalLowerCase().includes(category.toLocaleLowerCase()))
                .filter((item,index)=>item.title.LowerCase().includes(value.toLocaleLowerCase()))
                .map((item,index)=>{
                    return(
                        <div className='Card'>
                            <img src={item.image} height={'200px'} width={'200px'}/>
                            <div>{item.title}</div>
                            <div>{item.price}</div>
                            <div>{item.category}</div>
                        </div>
                    )
                })
            }
        </section>
    </div>
  )
}

export default App
