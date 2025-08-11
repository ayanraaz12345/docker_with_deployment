import React, { useContext } from "react"
import './css/Shop-category.css'
import {Shopcontext } from "../Context/Shopcontext"
import dropdown_icon from "../Component/Assets/Assets/dropdown_icon.png"
import Item from "../Component/Itens/Item"
const ShopCategory =(props)=>
{
  const {all_product} = useContext(Shopcontext);
   return(
      <div className="shop-category">
      <img  className="shopcategory-banner" src={props.banner} alt=""/>
      <div className="shop-category-index-short">
         <p>
            <span>Showing 1-12</span> out of 36 products
         </p>
         <div className="shopcategory-sort">
            Sort by<img src={dropdown_icon} alt=""  />
         </div>
      </div>
      <div className="shopcategory-product">
      {all_product.map((item,i)=>{
         
          if(props.category === item.category)
          {
            return<Item key= {i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>

          }
         
          else{
            return null;
          } 

      })}

      </div>
      <div className="shopcategory-ladmore">
         Explore More
      </div>
      </div>
   )
}
export default ShopCategory