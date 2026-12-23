import React from 'react';

// Import routing components from React Router
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  Outlet
} from 'react-router-dom';

// Import all page components
import Home from './Home';
import Veg from './Veg';
import NonVeg from './NonVeg';
import Dessert from './Dessert';
import Juice from './Juice';
import AboutUs from './AboutUs';
import Register from './Register';

// Import Redux and Cart component
import { useSelector } from 'react-redux';
import Cart from './Cart';

// Import CSS and Login component
import './App.css';
import Login from './assets/Login';

// Welcome Page
function Welcome() {
  return (
    <div className="welcome-page">
      <h1>INDIAN FOOD</h1>

      <h2>Welcome to Indian Food!!</h2>

      {/* Link to Home Page */}
      <Link to="/home" className="start-btn">
        Click Here
      </Link>
    </div>
  );
}

// Navigation Bar
function MainPage() {

  // Get cart items from Redux store
  let cartItems = useSelector((state) => state.cart) || [];

  // Calculate total cart items
  let cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Get logged-in user details
  let user = JSON.parse(localStorage.getItem("loggedInUser"));

  // Logout Function
  let logoutLogics = () => {
    // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();
  }

  return (
    <>
      {/* Main Heading */}
      <h1 className="heading">
        Welcome to INDIAN FOOD!!
      </h1>

      {/* Navigation Links */}
      <nav className="navbar">

        <Link to="/home">Home</Link>

        <Link to="/veg">Veg</Link>

        <Link to="/nonveg">Non-Veg</Link>

        <Link to="/dessert">Dessert</Link>

        <Link to="/juice">Juice</Link>

        {/* Display Cart Count */}
        <Link to="/cart">Cart ({cartCount})</Link>

        <Link to="/aboutus">About Us</Link>

        <Link to="/register">Register</Link>

        {/* Display Login or Logout Based on User Status */}
        {user ? (
          <>
            <span>Welcome {user.email.substring(0,user.email.indexOf("@"))}</span>
            <button onClick={logoutLogics}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="nav-link">
            <span>Login</span>
          </Link>
        )}

      </nav>

      {/* Display Selected Page */}
      <Outlet />
    </>
  );
}

// Main App
function App() {

  return (
    // Enable Browser Routing
    <BrowserRouter>

      {/* Define Application Routes */}
      <Routes>

        {/* Welcome Page Route */}
        <Route
          path="/"
          element={<Welcome />}
        />

        {/* Common Layout for All Main Pages */}
        <Route element={<MainPage />}>

          {/* Home Page Route */}
          <Route path="/home" element={<Home />} />

          {/* Veg Page Route */}
          <Route path="/veg" element={<Veg />} />

          {/* Non-Veg Page Route */}
          <Route path="/nonveg" element={<NonVeg />} />

          {/* Dessert Page Route */}
          <Route path="/dessert" element={<Dessert />} />

          {/* Juice Page Route */}
          <Route path="/juice" element={<Juice />} />

          {/* Cart Page Route */}
          <Route path="/cart" element={<Cart />} />

          {/* About Us Page Route */}
          <Route path="/aboutus" element={<AboutUs />} />

          {/* Register Page Route */}
          <Route path="/register" element={<Register />} />

          {/* Login Page Route */}
          <Route path="/login" element={<Login />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

// Export App Component
export default App;