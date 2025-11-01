// import { useState } from "react";
// export function EventBinding(){

import { useState } from "react";

    
//     const[msg ,setMsg]=useState(null);

//     function handleInsertClick(e,...product){
//         setMsg('Inserted successfully');
//       let [id,name,stock,cities,rating]=product;
//         console.log(`Id=${id}\n Name=${name}\nStock=${stock}\nCities=${cities}\nRating=${rating.Rate}`);
//         //    console.log(`Button value:${e.target.value}\n Button Id:${e.target.id}\n X position:${e.clientX}`);
//         console.log(`Button Value=${e.target.value}\n X Position=${e.clientX}`);
//     }
//     return(
//         <div className="container-fluid">
//             {/* <button value="Insert" id="btnInsert" onClick={handleInsertClick}>Insert</button> */}
//             <button value="Insert" id="btnInsert" onClick={(event)=>handleInsertClick(event,1,'TV',true,['Delhi','Hyd'],{Rate:4.2}) }>Insert</button>
//             <p>{msg}</p>
//         </div>
//     )
// }


export function data (){

    const[ msg,setMsg] =useState(null);

    function handleInsertClick(e,...product){

        setMsg('Insertmsg successfully');

        let[id,name,stock,cities,rating]=product

        console.log(`Id=${id}\nName=${name}\nStock=${stock}\nCities=${cities}\nRating=${rating.Rate}`);
        console.log(`Button value=${e.target.value}\n Xposition=${e.clientX}`);

    }return(
        <div className="container-fluid">
            <button value="Insert" id="btnInsert" onClick={(event)=>handleInsertClick(event,1,"TV",true,['Dehly','Hyd'],{Rate:4.2})}>Insert</button>
        </div>
    )
}
