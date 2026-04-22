import { actionTypes } from "./ActionTypes"

export interface IinitialState{
    count : number,
    textP : string
}

const initialState : IinitialState = {
    count : 0,
    textP : ""
}

interface Iincrement{
    type : actionTypes.INCREMENT
}
interface Idecrement {
    type : actionTypes.DECREMENT,
    payload : number
}

interface IhandleText{
    type : actionTypes.HANDLETEXT,
    payload : string
}
const Reducer=(state = initialState, action :Iincrement | Idecrement | IhandleText)=>{
    switch (action.type) {
        case actionTypes.INCREMENT : return {...state, count : state.count + 1}
        case actionTypes.DECREMENT : return {...state, count : state.count - action.payload }
       case actionTypes.HANDLETEXT : return {...state, textP : action.payload}
        default: return state
    }
}

export default Reducer