import{ useState,useEffect } from "react"

export default function Counter(){
    const[count,setCount] = useState(0)
    useEffect(()=>{document.title = count},[count])
    function Increment(){
       setCount(count + 1)
    }
    function Decrement(){
       setCount(count - 1)
    }
    function Reset(){
        setCount(0)
    }
    return(
        <>
        <h2>{count}</h2>
        <button onClick={Increment}>Increment</button>    
        <button onClick={Decrement}>Decrement</button>  
        <button onClick={Reset}> Reset </button>
        {
            count>10 && <p>Greater than 10</p>
        }
        </>                            
       );
}