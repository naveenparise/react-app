import axios from "axios";
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom";




export function ShoppingDetails(){

const[product,setProducts] =useState({id:0,title:null,description:null,price:0,category:0, image:0,rating:{rate:0,count:0}});

let params =useParams();
useEffect(()=>{
    axios.get(`https://fakestoreapi.com/products/${params.id}`)
    .then(response=>{
        setProducts(response.data);
    })
},[])

  return(
    <div>
        <h1>Details</h1>
        <dl>
            <img src={product.image} width="200" height="200" />     
            <dt>title</dt>
            <dd>{product.title}</dd>
             <dt>price</dt>
            <dd>{product.price}</dd>
        </dl>
        <Link to={`/products/${product.category}`}>Back to Products</Link>
    </div>
  )  
}