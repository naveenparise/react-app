import { createContext, useContext, useState } from "react";


let userContext =createContext(null);


export function Level2(){
    let context=useContext(userContext);

    return(
        <div className="bg-danger text-white p-4 m-4">

            <h4>Level-2 - {context} </h4>
           
        </div>
    )
    
}
export function Level1(){
    let context=useContext(userContext);

    return(
        <div className="bg-warning text-danger p-4 m-4">

            <h4>Level-1 - {context} </h4>
            <Level2/>

        </div>
    )
}
export function ContextDemo(){
    const[msg,setMsg] =useState('rockey');
    function handelNameChange(e){
        setMsg(e.target.value);
    }
    return(
           <div className="container-fluid mx-4 bg-secondary text-white p-4 mt-3">

            <div>

                <input type="text" onChange={handelNameChange} placeholder="User Name"/>

            </div>

            <h2>Parent Component - {msg} </h2>

            <userContext.Provider value={msg} >

                <Level1 />

            </userContext.Provider>

            

        </div>
    )
}