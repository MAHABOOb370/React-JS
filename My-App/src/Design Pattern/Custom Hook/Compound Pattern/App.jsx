import React, {useEffect,useState} from 'react'
import {Card,CardImage,CardTitle,CardDescription,CardRating} from './Design Pattern/Custom Hook/Compound Pattern/Card'
import axios from 'axios'
import './App.scss'

const App = () => {
    const [data,setData] = useState([])

    useEffect(()=>{
        axios.get("https://fakestoreapi.com/products")
        .then((res)=>setData(res.data))
    },[])
  return (
    <div>
      {
        data.map((item,index)=>{
            return(
                <Card key={item.id}>
                    <CardImage src={item.image}/>
                    <CardTitle title={item.title}/>
                    <CardDescription description={item.description}/>
                    <CardRating rating={item.rating.rate}/>
                </Card>
            )
        })
      }
    </div>
  )
}

export default App
