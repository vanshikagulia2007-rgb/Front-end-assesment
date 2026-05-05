import React from 'react'
import { useState,useEffect } from 'react'

const Xyz = ()=> {
  const[data , setData] = useState([]);

  const getData = async()=>{
    try{
      const a = await fetch("https://dummyjson.com/recipes");
      const b= await a.json();
      console.log(b.recipes);
      setData(b.recipes);

    }catch (error){
      console.log(error);
    }
  }

  useEffect(()=>{
    getData();
  },[]);

  return (
    <div>

      {data.map((each)=>(
        <div key={each.name} >
          <li><ul>{each.ingredients}</ul></li>
          <li><ol>{each.instructions}</ol></li>
          <h3>{each.tags.map((item)=>(
            <h6>{item}</h6>
          ))}</h3>

        </div>
      ))}
    </div>
  )
}

export default Xyz
