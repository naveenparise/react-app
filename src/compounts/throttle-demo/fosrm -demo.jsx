import { useState } from "react";

export function FormDemo(){
    const[userDetails,setUserDetails]=useState({UserName:null,Mobile:null,City:null});
    function handelSubmit(e){
        e.preventDefault();
        alert("Form Default");
        console.log(userDetails);

    }
    function handelNameChange(e){
        setUserDetails(
            {
               UserName:e.target.value,
               Mobile:userDetails.Mobile,
               City: userDetails.City
            }
        )
    }
    function handelMobileChange(e){
        setUserDetails(
            {
              UserName:userDetails.UserName,
               Mobile:e.target.value,
               City:userDetails.City
            }
        )
    }
    function handelCityChange(e){
        setUserDetails(
            {
               UserName:userDetails.UserName,
               Mobile:userDetails.Mobile,
               City: e.target.value
        }
    )
    }
    return(
        <div className="container-fluid">
            <h2>Register User</h2>
            <form onSubmit={handelSubmit}>
                <dl>
                    <dt>UserName</dt>
                    <dd><input type="text" onChange={handelNameChange} name="UserName"/></dd>
                    <dt>Mobile</dt>
                    <dd><input type="text" onChange={handelMobileChange} name="Mobile"/></dd>
                    <dt>city</dt>
                    <dd><select name="City" onChange={handelCityChange}>
                        <option>Select City</option>
                        <option>delhi</option>
                        <option>hyd</option>
                        </select>
                        </dd>
                </dl>
                <button type="submit">Register</button>
            </form>
        </div>
    )
}