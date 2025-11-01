import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { EMIcalculator } from "../tostopPropagation/emi-calculator";
import { CarouselDemo } from "../throttle-demo/carousel-demo";

export function PortfolioIndex(){
    return(
        <div className="Container-fluid">
            <BrowserRouter>
            <header className="text-center">
                <div className="fs-2">John</div>
                <div className="fs-5"> React Developer</div>
          <div className="fs-5"> My Projects</div>
          <nav>
            <span><Link to="/">Home</Link></span>
             <span className="mx-5"><Link to ="/emi">EMI calculator</Link></span>
              <span className="mx-5"><Link to= "/Carousel">Carousel</Link> </span>
          </nav>

            </header>
            <section>
                <Routes>
                    <Route path="/" element={<div>Hello!i am john React Developer</div>}/>
                    <Route path="emi" element={<EMIcalculator/>}/>
                    <Route path="Carousel" element={<CarouselDemo/>}/>
                    <Route path="*" element={<div><h3>Requested path Not Found</h3></div>}/>
                </Routes>
            </section>
            
            
            
            
            </BrowserRouter>

        </div>
    )
}