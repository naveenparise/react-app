import { useEffect, useState } from "react";


export function Userlogin(){
    useEffect(()=>{
        console.log('Login Component Mounted');
        return()=>{
            console.log('login Component unMounted');
        }
    },[])
    return(
        <div>
            <h3>User Login</h3>
        </div>
    )
}

export function UserRegister(){
    useEffect(()=>{
        console.log('Register Component Mounted');
        return()=>{
            console.log('Register Component unMounted');
        }
    },[])
    return(
        <div>
            <h3>User Register</h3>
        </div>
    )
}


export function LifeCycleDemo(){
    const[component,setComponent] =useState(null);

   
     function handleLoginClick(){
     setComponent(<Userlogin/>);
     }
     function handleRegisterClick(){
        setComponent(<UserRegister/>);
     }
    
    return(
        <div className="Container-fluid">
            <h3>LifeCycleHome</h3>
            <button onClick={handleLoginClick}>Login</button>
            <button onClick={handleRegisterClick}>Register</button>
            <hr/>
            <div>
                {
                    component
                }
            </div>
        </div>
    )
}