import { useState } from "react";
import { EMIcalculator } from "../tostopPropagation/emi-calculator";
import { CarouselDemo } from "../throttle-demo/carousel-demo";
import { MouseDemo } from "../mouse-demo/mouse-demo";


export function ConditionDemo(){
    const[view,setView] =useState(null);

    function handelEmi(){
        setView(<EMIcalculator/>);
    }
    function handelCarousel(){
        setView(<CarouselDemo/>);
    }
    function handelMouse(){
        setView(<MouseDemo/>)
    }

    return(
        <div className="container-fluid">
            <h2>Home</h2>
            <button onClick={handelEmi} className="btn btn-primary">EMI Calculator</button>
            <button onClick={handelCarousel} className="btn btn-warning mx-2"  > Carousel</button>
            <button onClick={handelMouse} className="btn btn-secondary mx-2">Mouse</button>
            
            <hr/>
            <div>
                {view}
            </div>
        </div>
    )
}