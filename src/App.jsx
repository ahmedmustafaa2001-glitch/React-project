import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [count,setCount] = useState(0)
  const [products,setProducts] = useState([])
useEffect (()=>{
  fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => setProducts(data))
  .catch(err => console.error(err));
},[])
const inputVal = useRef();
function Change(){
  console.log(inputVal.current.value);
  // inputVal.current.focus()
}

  function increase(){
  setCount(count+1);
}
function deacrease(){
  setCount(count-1);
}
function reset(){
  setCount(0);
}

  const [Name,SetName] = useState("ahmed");
  function change(){
  if(Name==="ahmed"){
SetName("wa2el gassar");
  }else{
    SetName("ahmed");
  }
}
  return (
    <>
    {products.map((item)=>(
    <div>
      <h1>{item.title}</h1>
      <img src={item.image} alt={item.description} />
      <p>{item.price}EGP</p>
    </div>
    )
  )
    }

    <button onClick={increase}>+</button>
    <button onClick={deacrease}>-</button>
    <button onClick={reset}>reset</button>
    <button onClick={change}>change Name</button>
<p>{Name}</p>
    <p>{count}</p>


    <input type="text" ref={inputVal} />
    <button onClick={Change}>Get Change</button>
    </>
  )

  
}

export default App
