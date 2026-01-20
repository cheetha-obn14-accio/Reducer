import {useReducer, useState} from "react" 

// counter: 

// increament , decrement, reset

const intialState = 0

// {gold: 0, silver:0, bronze:0}

function reducerFunction(state, action){ // {type: "increament", payload: 10}

    console.log("hellloooooo")

    if(action.type == "increase"){
        return state+action.payload
    }
    else if(action.type == "decrease"){
        return state - action.payload
    }
    else if(action.type == "reset"){
        return intialState
    }
    else{
        return state
    }
     
}

const Basics = ()=>{

     const [state, dispatch] = useReducer(reducerFunction, intialState)

    //  const   [state1, d1] = useReducer(r1, 100)

     


    return(
        <div>
           <h1> Value: {state}</h1>
           <button onClick={()=>dispatch({type: "increase",payload: 20})}> Inc </button>
           <button onClick={()=>dispatch({type: "decrease",payload: 10})}> Dec </button>
           <button onClick={()=>dispatch({type: "reset"})}> reset </button>
        </div>
    )
}

export default Basics



// counter = 0



// actions:  {type: increment}, {type: devremet}
// reducer
// dispatch
// pure function:
// let count = 0
// function hello(x){
  
//   console.log(count++ + x*x)
  
// }

// hello(3)
// hello(3)
// hello(3)
// hello(3)