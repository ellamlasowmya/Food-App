// Import AboutUs CSS file
import './AboutUs.css';

// AboutUs Component
function AboutUs() {
  return (
    // Main about container
    <div className="about-container">

      {/* Heading Section */}
      <div className="about-header">
        <h1>INDIAN FOOD</h1>
        <h2>About Us</h2>

        <p>
          Welcome to INDIAN FOOD! We bring you the
          delicious taste of traditional Indian cuisine.
          We offer a wide variety of vegetarian and
          non-vegetarian dishes prepared with fresh
          ingredients and authentic Indian spices.
        </p>
      </div>

      {/* About Indian Cuisine */}
      <div className="about-info">
        <h2>About Indian Cuisine</h2>

        <p>
          Indian food is famous for its rich flavors,
          colorful spices and traditional cooking styles.
          Every region of India offers unique dishes
          with different tastes and ingredients.
          Our goal is to share the delicious taste
          of Indian food with everyone.
        </p>
      </div>

      {/* Food Categories */}
      <h1 className="food-heading">Our Food Categories</h1>

      <div className="food-categories">

        {/* Veg Food Section */}
        <div className="food-card veg-card">

          {/* Veg Food Image */}
          <img
            src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500"
            alt="Indian Veg Food"
          />

          <h2>Vegetarian Foods</h2>

          <p>
            Explore our delicious vegetarian dishes
            made with fresh vegetables, herbs and
            traditional Indian spices.
          </p>

          {/* List of Veg Items */}
          <h3>Popular Veg Items</h3>

          <ul>
            <li>Veg Biryani</li>
            <li>Paneer Butter Masala</li>
            <li>Masala Dosa</li>
            <li>Idli and Sambar</li>
            <li>Palak Paneer</li>
            <li>Veg Fried Rice</li>
            <li>Chole Bhature</li>
            <li>Dal Tadka</li>
          </ul>

        </div>

        {/* Non-Veg Food Section */}
        <div className="food-card nonveg-card">

          {/* Non-Veg Food Image */}
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"
            alt="Indian Non Veg Food"
          />

          <h2>Non-Vegetarian Foods</h2>

          <p>
            Enjoy our tasty non-vegetarian dishes
            prepared with fresh ingredients and
            authentic Indian spices.
          </p>

          {/* List of Non-Veg Items */}
          <h3>Popular Non-Veg Items</h3>

          <ul>
            <li>Chicken Biryani</li>
            <li>Mutton Curry</li>
            <li>Butter Chicken</li>
            <li>Chicken 65</li>
            <li>Fish Fry</li>
            <li>Egg Curry</li>
            <li>Prawn Masala</li>
            <li>Chicken Tikka</li>
          </ul>

        </div>

      </div>

      {/* Speciality Section */}
      <div className="about-special">
        <h1>Why Choose INDIAN FOOD?</h1>

        {/* Special Features */}
        <div className="special-items">
          <h3>Fresh Ingredients</h3>
          <h3>Authentic Indian Taste</h3>
          <h3>Quality Food</h3>
          <h3>Variety of Dishes</h3>
        </div>

        {/* Mission Statement */}
        <p>
          Our mission is to make every meal delicious
          and memorable. Enjoy the real taste of India!
        </p>
      </div>

    </div>
  );
}

// Export AboutUs component
export default AboutUs;