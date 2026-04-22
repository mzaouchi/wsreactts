import { actionTypes } from "./ActionTypes"

export const increment=()=>{
    return(
        {
            type : actionTypes.INCREMENT
        }
    )
}

export const decrement=(payload : number)=>{
    return(
        {
            type : actionTypes.DECREMENT,
            payload

        }
    )
}

export const handleText=(payload : string)=>{
    return(
        {
            type : actionTypes.HANDLETEXT,
            payload
        }
    )
}