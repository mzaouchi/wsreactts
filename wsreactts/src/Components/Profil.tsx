import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { IinitialState } from "../Redux/Reducer"
import { decrement, handleText, increment } from "../Redux/Actions"

interface PropsProfil {
    name : string, 
    age : number, 
    show : boolean
}

const Profil : React.FC<PropsProfil> =({name, age, show})=>{
    
    const [num, setNum] = useState<number>(0)
    const count = useSelector((state : IinitialState)=> state.count)
    const dispatch = useDispatch()
    const textP = useSelector((state : IinitialState)=> state.textP)
    return(
        <div>
            <h1>Profil Component</h1>
            <h2>{name}</h2>
            <input type="number" onChange={(e)=> setNum(Number(e.target.value))}/>
            <h3>{num}</h3>

            <button onClick={()=>dispatch(decrement(7))}>-</button>
            <span>{count}</span>
            <button onClick={()=> dispatch(increment())}>+</button>
            <input type="text" onChange={(e)=> dispatch(handleText(e.target.value))}/>
            <h2>{textP}</h2>
        </div>
    )
}

export default Profil