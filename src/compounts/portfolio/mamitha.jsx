import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { EMIcalculator } from "../tostopPropagation/emi-calculator";
import { CarouselDemo } from "../throttle-demo/carousel-demo";
import { ButtonDemo } from "../../button events/button-demo";
import { ConditionDemo } from "../condi/conditional-demo";


export function M(){
    return(
        <div className="container-fluid">
            <BrowserRouter>
            <div className="mx-2 mt-5">
                <h2>CREATED NEW PROJECT</h2>
         <div className="mt-3"> CONNECTED TO APPS </div>
         <header>
            <nav>
                <span ></span>
                 <span ></span>
                  <span className="=mx-2" ><Link to= "/emi" >EMI Calculator</Link></span>
                   <span  className="mx-2"><Link to = "/carousel">Carousel Demo</Link></span>
                    <span  className="mx-2"><Link to = "/Button">ButtonDemo</Link></span>
                    <span className="mx-2"><Link to = "/Condition">Conditional</Link> </span>
            </nav>
         </header>
           <section>
             <Routes>
                <Route path="/" />
                <Route path="emi"element= {<EMIcalculator/>}/>
                <Route path="Carousel" element={<CarouselDemo/>}/>
                <Route path="Button" element={<ButtonDemo />}/>
                <Route path="condition" element={<ConditionDemo/>}/>
            </Routes>


           </section>

            </div>
            
            
            
            </BrowserRouter>

        </div>
    )
}