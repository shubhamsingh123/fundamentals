import { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div><Counter/></div>
    </>
  )
}


function Counter(){

  const [count , setCount] = useState(0);

  function increaseCount(){
      setCount(count +1);
      // console.log("Hello");
  }

  function decreaseCount(){
      setCount(count -1);
      // console.log("Hello");
  }

  function resetCount(){
      setCount(0);
      // console.log("Hello");
  }

  useEffect(()=>{
  const cleanup = setInterval(()=>{
    setCount(count=>count +1);
  } , 1000)

  return ()=> clearInterval(cleanup)

  } , []
)
 

  return(
    <div>
      <h1>{count}</h1>
      <button onClick={increaseCount}>Increase count</button>
      <button onClick={decreaseCount}>Decrease count</button>
      <button onClick={resetCount}>Reset count</button>
    </div>
  )
  
}

export default App
