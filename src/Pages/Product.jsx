import React, { useContext } from "react"
import { Shopcontext } from "../Context/Shopcontext"
import { useParams } from "react-router-dom";
import Breadcrums from "../Component/Breadcrums/Breadcrums";
import ProductDisplay from "../Component/ProductDisplay/ProductDisplay";
import Descriptionbox from "../Component/Descriptionbox.jsx/Description_box";
import Relatedproduct from "../Component/Relatedproduct/Relatedproduct";


const Product = ()=>
{
   const {all_product}=useContext(Shopcontext);
   const {productid}= useParams();
   const product=all_product.find((e)=>e.id===Number(productid));
   return(
      <div>
    <Breadcrums product={product}/>
      <ProductDisplay product={product}/>
      <Descriptionbox/>
      <Relatedproduct/>
      

      </div>
      
   )
}
export default Product