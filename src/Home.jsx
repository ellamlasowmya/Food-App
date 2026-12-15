
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">

{/* Menu Bar */}
<nav className="menu-bar">
  <Link to="/">Home</Link>
  <Link to="/veg">Veg</Link>
  <Link to="/nonveg">Non-Veg</Link>
  <Link to="/cart">Cart</Link>
  <Link to="/aboutus">About Us</Link>
</nav>


      {/* Welcome Section */}
      <div className="hero-section">
        <h1>Welcome to INDIAN FOOD</h1>

        <p>
          Enjoy delicious, fresh and tasty food.
          We serve the best Veg and Non-Veg dishes
          for every food lover.
        </p>

        <button>Explore Foods</button>
      </div>

      {/* Food Categories */}
      <h1 className="category-title">Our Food Categories</h1>

      <div className="home-cards">

        {/* Veg Card */}
        <div className="home-card">

          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500"
            alt="Veg Food"
          />

          <h2>Vegetarian Foods</h2>

          <p>
            Enjoy fresh vegetables, healthy salads,
            paneer dishes and delicious vegetarian meals.
          </p>

          <button>View Veg Foods</button>

        </div>

        {/* Non Veg Card */}
        <div className="home-card">

          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"
            alt="Non Veg Food"
          />

          <h2>Non-Vegetarian Foods</h2>

          <p>
            Taste delicious chicken, mutton, fish,
            prawns and other tasty non-veg dishes.
          </p>

          <button>View Non-Veg Foods</button>

        </div>

      </div>

      {/* Special Offers */}
      <div className="offer-section">

        <h1>Special Food Offers!</h1>

        <p>
          Delicious food, amazing taste and
          quality ingredients at affordable prices.
        </p>

        <h2>Good Food, Good Mood!</h2>

      </div>

      {/* Footer */}
      <footer className="home-footer">
        <h3>Food Store</h3>
        <p>Fresh Food | Best Quality | Delicious Taste</p>
        <p>© 2026 Food Store. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
