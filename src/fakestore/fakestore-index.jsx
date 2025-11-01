import { useState } from "react";
import { FakestoreProducts } from "./fakestore-products";


 
export function FakestoreIndex(){
    const[cartItems,setCartItems] =useState([]);
    const[cartItemCount,setCartItemCount]=useState(0);

    function handleAddToCartClick(e){
    cartItems.push(e);
    alert(`${e.title}\nAdded to cart`);
    setCartItemCount(cartItems.length);
    }
    return(

        <div className="continer-fluid">
            <header className="border mt-2 border-1 p-4 d-flex justify-content-between">
            <div className="fs-4 fw-bold">Fakestore</div>
            <nav >
                <div className="input-group">
                    <input type="text" className="form-control"placeholder="search fakestore"/>
                    <button className="btn btn-warning bi bi-search"></button>
                </div>

            </nav>
            <div>
                <button data-bs-target="#cart" data-bs-toggle="offcanvas" className="btn btn-warning bi bi-cart4 position-relative p-3">your cart<span className="position-absolute top-0 end-0 bg-danger badge text-white fs-6 rounded rounded-circle"style={{right:'-10px',top:'-5px'}}>{cartItemCount}</span></button>
                <div className="offcanvas offcanvas-end"id="cart">
                    <div className="offcanvas-header">
                        <h3>your cart Items</h3>
                            <button className="btn btn-close" data-bs-dismiss="offcanvas"></button>
                    </div>
                    <div className="offcanvas-body">
                        <table className="table table-hover">
                            <thead>
                               <tr>
                                 
                                   <th>Title</th>
                                   <th>preview</th>
                                   <th>price</th>
                               </tr>
                            </thead>
                            <tbody>
                                {
                                    cartItems.map(item=>
                                        <tr key={item.id}>
                                            <td>{item.title}</td>
                                            <td><img src={item.image} width="50" height="50"/></td>
                                            <td>{item.price}</td>
                                        </tr>
                                    )
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        
        </header>
        <section className="mt-4">
        <FakestoreProducts addToCart={handleAddToCartClick}/>
        </section>
        </div>
    )
}