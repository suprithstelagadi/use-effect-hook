import { useState,useEffect } from 'react'

import './App.css'

import Navbar from './components/Navbar.jsx'

function App() {
  const [count, setCount] = useState(0)
  const[color,setcolor] = useState(0)

  useEffect(() => {
    alert("wellcome to page")
  }, [])
    useEffect(() => {
    alert("count was changed")
    setcolor(color+1)
  }, [count])
  
    /* useEffect(() => {
       first
     
       return () => {
         second
       }
     }, [third])
       */

  return (
    <>
 
        <Navbar color={"red "+"blue "+color}/>
     
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
       
   
    </>
  )
}

export default App


//useEffect is a React Hook used to perform side effects in functional components.

/*
Run on Every Render
useEffect(() => {
  console.log("Component rendered");
});

 No dependency array → runs after every render
 



 2️⃣ Run Only Once (On Mount)
useEffect(() => {
  console.log("Component mounted");
}, []);


📌 Empty dependency array
Used for:

API calls

Initial setup
 
 
 


3️⃣ Run When State or Prop Changes
useEffect(() => {
  console.log("Count changed");
}, [count]);


📌 Runs only when count changes
 
 */ 