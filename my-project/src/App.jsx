// jsx is syntax jo allow karta h html ko js me likhne keliye

// import { useState } from 'react'
// import Xyz from './components/Xyz'

// import './App.css'
// import Abcd from './components/Abcd'
// import Mno from './components/Mno'
// import Vanshika from './components/Vanshika'



// function App() {
//   const [count, setCount] = useState(0);
//   const a= 'hello i am data from props';

//   return (
//     <>
//       <h1>hello! i am learning react js</h1>
      
//       {/* <Abcd data = {a} />
//       <Mno /> */}
//       <Xyz/>
//     </>
//   );


// const a='hello i am data from props';
//   const[number,setNUMBER] = useState(0);
//   const increment = ()=>{
//     setNUMBER(number +1)
//   }
//   const decrement = ()=>{
//     setNUMBER(number -1)
//   }
//   return(
//     <div>
//       {/* <Vanshika data = {a}/> */}
//        <h1>{number}</h1>
//        <button onclick = {increment}>Increment</button>
//        <button onclick = {decrement}>Decrement</button>
//        {/* <Vanshika/> */}
//     </div>
//   )

// }

// export default App




// import React from 'react'
// import { useState,useEffect } from 'react'

// const App = ()=> {
//   const[data , setData] = useState([]);

//   const getData = async()=>{
//     try{
//       const a = await fetch("https://dummyjson.com/posts");
//       const b= await a.json();
//       console.log(b.posts);
//       setData(b.posts);

//     }catch (error){
//       console.log(error);
//     }
//   }

//   useEffect(()=>{
//     getData();
//   },[]);

//   return (
//     <div>
//       <button type="button" class="btn btn-primary">Primary</button>
// <button type="button" class="btn btn-secondary">Secondary</button>
// <button type="button" class="btn btn-success">Success</button>
// <button type="button" class="btn btn-danger">Danger</button>
// <button type="button" class="btn btn-warning">Warning</button>
// <button type="button" class="btn btn-info">Info</button>
// <button type="button" class="btn btn-light">Light</button>
// <button type="button" class="btn btn-dark">Dark</button>

// <button type="button" class="btn btn-link">Link</button>

//       {data.map((each)=>(
//         <div key={each.id} >
//           <h1>{each.title}</h1>
//           <p>{each.body}</p>
//           <h3>{each.tags.map((item)=>(
//             <h6>{item}</h6>
//           ))}</h3>

//         </div>
//       ))}
//     </div>
//   )
// }

// export default App



// import {BrowserRouter,Routes,Route} from "react-router-dom";

// import React from 'react'
// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import NotFound from "./Pages/NotFound";

// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>              
      
//       <Routes>
//       <Route exact path="/Home" element={<Home/>}/>
//       <Route exact path="/About" element={<About/>}/>
//       <Route path="*" element={<NotFound/>}/>

//       </Routes>
//       </BrowserRouter>
//     </div>
//   )
// }

// export default App






import Props from "./components/Props";
import ClassState from "./components/ClassState";
import UseState from "./components/UseState";
import UseEffect from "./components/UseEffect";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Front-end Assignment </h1>

      <hr />

      <h2>1. Props Example</h2>
      <Props name="Vanshika" />

      <hr />

      <h2>2. State Example</h2>
      <ClassState />

      <hr />

      <h2>3. useState Example</h2>
      <UseState />

      <hr />

      <h2>4. useEffect Example</h2>
      <UseEffect />
    </div>
  );
}

export default App;