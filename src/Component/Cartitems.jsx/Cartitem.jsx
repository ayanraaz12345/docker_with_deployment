import React, { useContext } from "react";
import { Shopcontext } from "../../Context/Shopcontext";
import remove_icon from "../Assets/Assets/cart_cross_icon.png"
import "./Cartitems.css"

const CartItems =()=>{
   const{getTotalCartAmount ,all_product,cartItems,removeFromCart}= useContext(Shopcontext)
  return(
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>product</p>
        <p>Title</p>
        <p>price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr/>
      {all_product.map((e)=>{
        if(cartItems[e.id]>0)
        {
          return<div>
        <div className="cartitems-format cartitems-format-main">
          <img src={e.image}alt="" className="carticon-product-icon"/>
          <p>{e.name}</p>
          <p>${e.new_price}</p>
          <button className="cartitems-quality">{cartItems[e.id]}</button>
          <p>${e.new_price*cartItems[e.id]}</p>
          <img className="carticon-removeicon" src={remove_icon} onClick={()=>{removeFromCart(e.id)}}alt=""/>
        </div>
        <hr/>
      </div>  
        }
        return null;

      })}
      <div className="cartitem-down">
        <div className="cartitem-total">
          <h1>Cart Totals</h1>
          <div>
            <div className="cartitems-totals-items">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr/>
            <div className="cartitems-totals-items">
                <p>Shipping Fee</p>
                <p>Free</p>
            </div>
            <hr/>
            <div className="cartitems-totals-items">
              <h3>Total</h3>
              <h3>${getTotalCartAmount()}</h3>
            </div>
          </div>
          <button>PROCEED TO CHECKOUT</button>
        </div>
        <div className="cartitems-promocode">
          <p>If you have promocode please Enter it here</p>
          <div className="cartitems-promoobox">
            <input type="text"placeholder="promo code"/>
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>

  )

}
export default CartItems
