import { useState } from "react"
import { Valor } from "./Valor"

export const Contador = () => {

    const [count, setCount] = useState(0)
    if(!Array.prototype.forEach){
        Array.prototype.forEach = function(ele){

        }
    }
    ["hola"].forEach((ele) => {

    })

    return (
        <div> 
           <span>Contador: {count}</span>
           <button onClick={() => setCount(count + 1)}>+</button>
           <Valor />
        </div>
    )
}

