import React, { useState } from 'react'

const App = () => {
      console.log('App rendering');
      
  let [count,setCount]=useState(0);
  const[obj,setObj]=useState({
    name:'Yashwant',
    age:'22',
    skills:'fullstack'
  })


  let[Arr,setArr]=useState(['Yashawnt','Arti','Om','vinod'])

  
  return (
    <div>
      <h1>Count-{count}</h1>      
      <button onClick={()=>{
        setCount(count+1)
               
      }} >Increment</button> 
 
     <h1>Name-{obj.name}</h1>
     <h1>Age-{obj.age}</h1>
      <button onClick={()=>{
        
        setObj({...obj,name:'Arya',age:'19'})


      

      }}>Change name</button>

    <button onClick={()=>{
           console.log(Arr);
           
             Arr[2]='Riya'
            setArr([...Arr])
            
    }}>Change Arr name</button>     

    </div>
  )
}

    export default App
