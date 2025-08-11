/*import React, { createContext, useState } from "react";
import all_product from "../Component/Assets/Assets/all_product"

export const Shopcontext =createContext(null);
const getDefaultCart =()=>{
   let cart = {};
   for (let index = 0; index <all_product.length+1; index++) {
      cart[index] =0;

      
   }
   return cart;
}
const ShopcontextProvider=(props)=>{
   const [cartItems,setCartItems]=useState(getDefaultCart());
   
   console.log(cartItems)
   const addToCart= (itemId)=>
   {
      setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}));
      console.log(cartItems);
   }
   const removeFromCart= (itemId)=>
   {
      setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))

   }
   const getTotalCartAmount =  () =>
   {
      let totalAmount = 0;
      for(const item in cartItems)
      {
         if(cartItems[item]>0)
         {
         let iteminfo= all_product.find((product)=>product.id ===Number(item))
            totalAmount += iteminfo.new_price * cartItems[item];
         }
         return totalAmount;
      }

   }
   const contextValue={getTotalCartAmount,all_product,cartItems,addToCart,removeFromCart};
   

  
   return(
      <Shopcontext.Provider value={contextValue}>
      {props.children}
      </Shopcontext.Provider>
   )

}
export default ShopcontextProvider; */

import React, { createContext, useState } from "react";
import all_product from "../Component/Assets/Assets/all_product";

export const Shopcontext = createContext(null);

const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index < all_product.length + 1; index++) {
    cart[index] = 0;
  }
  return cart;
};

const ShopcontextProvider = (props) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());

  const addToCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = all_product.find((product) => product.id === Number(item));
        totalAmount += itemInfo.new_price * cartItems[item];
      }
    }
    return totalAmount; // Moved the return statement outside the loop
  };
  const getTotalCartItems= ()=>{
   let totalItem=0;
   for(const item in cartItems)
   {
      if (cartItems[item]>0)
      {
         totalItem+=cartItems[item];
      }
   }
   return totalItem
  }

  const contextValue = {
   getTotalCartItems,
    getTotalCartAmount,
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
  };
  
  return(
    <Shopcontext.Provider value={contextValue}>
      {props.children}
    </Shopcontext.Provider>
  )
}

export default ShopcontextProvider;
