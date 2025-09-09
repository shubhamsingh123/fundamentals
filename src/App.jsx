import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{backgroundColor: "grey",
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      flexDirection: "column"
}}><NewApp/></div>
    </>
  )
}


function NewApp(){
  const [count , setCount] = useState(0);

  function justClick(){
    setCount(count +1);
  }

  function justReset(){
    setCount(0);
  }

  return(
    <>
    <p>Count {count}</p>
    <div style={{display : "flex" , direction : "column" , alignItem : "center" , justifyContent : "center"}}>
    <button onClick={justClick}>click</button>
    <button onClick={justReset}>reset</button>
    </div>
    </>

  )
}

export default App
