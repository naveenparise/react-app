

import { useState } from "react";


export function EventBinding (){

   function NavClick(){
    alert(`navber clicked-navigation to home`);
}
function searchClick(){
    alert('search Click-show search results');

    }return(
         <div className="container-fluid">
        <nav onClick={NavClick} className="p-2 border border-2 border-dark m-4">
            <h2>Amezon</h2>
            <button onClick={searchClick} className="btn bi bi-search btn warning"></button>
        </nav>
    </div>
       
    )
}