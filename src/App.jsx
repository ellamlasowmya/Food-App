import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import Veg from './Veg'
import NonVeg from './NonVeg'
import AboutUs from './AboutUs'
import { useSelector } from 'react-redux'
import Cart from './Cart'

function App() {
  let cartItems=useSelector(state=>state.Cart);

  let cartCount=cartItems.reduce(
    (total,item)=>total+item.quantity,0);
  return (
    <>
    <BrowserRouter>
    <Link to='/home'>Home</Link>
    <Link to='/veg'>Veg</Link>
    <Link to='/nonveg'>Nonveg</Link>
    <Link to='/cart'>Cart({cartCount})</Link>
    <Link to='/aboutus'>AboutUs</Link>
    <Routes>
      <Route path="/"element={<Home/>}/>
      <Route path="/home" element={<Home/>} />
      <Route path="/veg" element={<Veg/>} />
      <Route path="/nonveg" element={<NonVeg/>} />
      <Route path="/cart" element={<Cart/>} />
      <Route path="/aboutus" element={<AboutUs/>} />
      </Routes>
    </BrowserRouter>
    </>
  );
}
export default App;