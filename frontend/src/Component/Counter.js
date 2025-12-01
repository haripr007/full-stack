import React,{useState} from 'react'

const Counter = () => {
    const [data,setData]=useState(0);
    const handleIncrement=()=>{
        setData(data+1)
    }
    const handleDecrement=()=>{
        setData(data-1)
    }
  return (
    <div>
        Count:{data}
        <button onClick={handleIncrement}> increment</button>
        <button onClick={handleDecrement}> decrement</button>
    </div>
  )
}

export default Counter
