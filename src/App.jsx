import React from 'react';

import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Outlet
} from 'react-router-dom';

import Home from './Home';
import Veg from './Veg';
import NonVeg from './NonVeg';
import Dessert from './Dessert';
import Juice from './Juice';
import AboutUs from './AboutUs';
import Register from './Register';

import { useSelector } from 'react-redux';
import Cart from './Cart';

import './App.css';
import Login from './assets/Login';

// Welcome Page
function Welcome() {
  return (
    <div className="welcome-page">
      <h1>INDIAN FOOD</h1>

      <h2>Welcome to Indian Food!!</h2>

      <Link to="/home" className="start-btn">
        Click Here
      </Link>
    </div>
  );
}

// Navigation Bar
function MainPage() {

  let cartItems = useSelector((state) => state.cart) || [];

  let cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  let logoutLogics = () =>{
     // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();
  }

  return (
    <>
      <h1 className="heading">
        Welcome to INDIAN FOOD!!
      </h1>

      <nav className="navbar">

        <Link to="/home">Home</Link>

        <Link to="/veg">Veg</Link>

        <Link to="/nonveg">Non-Veg</Link>

        <Link to="/dessert">Dessert</Link>

        <Link to="/juice">Juice</Link>

        <Link to="/cart">Cart ({cartCount})</Link>

        <Link to="/aboutus">About Us</Link>

        <Link to="/register">Register</Link>

        {user ? (
                  <>
                    <span>Welcome {user.email}</span>
		               <button onClick={logoutLogics}>Logout</button>
                   </>
                ): (
            <Link to="/login" className="nav-link">
              <span>Login</span>
            </Link>
            )}

      </nav>

      <Outlet />
    </>
  );
}

// Main App
function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Welcome />}
        />

        <Route element={<MainPage />}>

          <Route path="/home" element={<Home />} />

          <Route path="/veg" element={<Veg />} />

          <Route path="/nonveg" element={<NonVeg />} />

          <Route path="/dessert" element={<Dessert />} />

          <Route path="/juice" element={<Juice />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/aboutus" element={<AboutUs />} />

          <Route path="/register" element={<Register />} />

          <Route path="/login" element={<Login />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;