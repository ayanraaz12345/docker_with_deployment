import React, { useContext, useRef, useState } from 'react'
import './Navbar.css'
import logo from '../Assets/logo.png'
import cart from '../Assets//cart_icon.png'
import { Link } from 'react-router-dom'
import { Shopcontext } from '../../../Context/Shopcontext'
import dropdown from '../Assets/dropdown.png'


const Navbar = () => {
   const [menu, setMenu] = useState("Shop");
   const { getTotalCartItems } = useContext(Shopcontext);
   const menuRef = useRef();
   const dropdown_toggle = (e) => {
      menuRef.current.classList.toggle('nav-menu-visible');
      e.target.classList.toggle('open')
   }
   return (

      <div className='Navbar'>
         <div className='Nav-logo'>
            <img src={logo} alt="" />
            <p>SHOPPER</p>

         </div>
         <img className="nav_dropdown" onClick={dropdown_toggle} src={dropdown} alt='' />
         <ul ref={menuRef} className='nav-menu'>
            <li onClick={() => { setMenu("shop") }}><Link style={{ textDecoration: 'none' }} to='/shop'>Shop</Link>  {menu === "shop" ? <hr /> : <></>}</li>
            <li onCl ick={() => { setMenu("mens") }}><Link style={{ textDecoration: 'none' }} to='/mens'>men</Link>{menu === "mens" ? <hr /> : <></>}</li>
            <li onClick={() => { setMenu("womens") }}><Link style={{ textDecoration: 'none' }} to='womens' >women</Link>{menu === "womens" ? <hr /> : <></>}</li>
            <li onClick={() => { setMenu("kids") }}> <Link style={{ textDecoration: 'none' }} to='kids'>kids</Link> {menu === "kids" ? <hr /> : <></>}</li>

         </ul>
         <div className='nav-login-cart'>
            <Link to='/login'><button>Login</button></Link>
            <Link to='/cart'><img src={cart} alt="" /></Link>
            <div className='nav-login-count'>{getTotalCartItems()}</div>
         </div>
      </div>
   )
}
export default Navbar


/*import  React, { useContext, useState }  from 'react' 
import './Navbar.css'
import logo from '../Assets/logo.png'
import cart from '../Assets//cart_icon.png'
import { Link } from 'react-router-dom'
import { Shopcontext } from '../../../Context/Shopcontext'

const Navbar= ()=>
{
   const [menu,setMenu] = useState("Shop");
   const { getTotalCartItems}=useContext(Shopcontext);
   return(

      <div className='Navbar'>
      <div className='Nav-logo'>
         <img src={logo} alt=""/>
         <p>SHOPPER</p>

      </div>
<ul className='nav-menu'>
<li onClick={()=>{setMenu("shop")}}><Link style={{textDecoration:'none'}}to='/shop'>Shop</Link>  {menu==="shop"?<hr/>:<></>}</li>
<li  onClick={()=>{setMenu("mens")}}><Link style={{textDecoration:'none'}} to='/mens'>men</Link>{menu==="mens"?<hr/>:<></>}</li>
<li  onClick={()=>{setMenu("womens")}}><Link style={{textDecoration:'none'}} to='womens' >women</Link>{menu==="womens"?<hr/>:<></>}</li>
<li  onClick={()=>{setMenu("kids")}}> <Link style={{textDecoration:'none'}} to='kids'>kids</Link> {menu==="kids"?<hr/>:<></>}</li>

</ul>
<div className='nav-login-cart'>
   <Link to='/login'><button>Login</button></Link>
  <Link to ='/cart'><img src={cart} alt=""/></Link> 
   <div className='nav-login-count'>{getTotalCartItems()}</div>
</div>
   </div>
   )
}
export default Navbar*/




