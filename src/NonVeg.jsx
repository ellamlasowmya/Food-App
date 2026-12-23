import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from './CartSlice';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './NonVeg.css';

// NonVeg Component
function NonVeg() {

  // Get Redux dispatch function
  const dispatch = useDispatch();

  // Get cart items from Redux store
  const cartItems = useSelector((state) => state.cart) || [];

  // List of 20 non-vegetarian food items
  const foods = [
    { id: 1, name: 'Chicken Biryani', price: 180, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400', description: 'Aromatic rice cooked with spicy chicken.' },
    { id: 2, name: 'Mutton Biryani', price: 250, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400', description: 'Delicious traditional mutton biryani.' },
    { id: 3, name: 'Chicken Curry', price: 160, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400', description: 'Tender chicken in rich spicy gravy.' },
    { id: 4, name: 'Fish Fry', price: 140, image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=400', description: 'Crispy and flavourful fried fish.' },
    { id: 5, name: 'Chicken 65', price: 150, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400', description: 'Spicy and crispy chicken starter.' },
    { id: 6, name: 'Prawn Curry', price: 220, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400', description: 'Juicy prawns cooked in delicious curry.' },
    { id: 7, name: 'Egg Curry', price: 100, image: 'https://images.unsplash.com/photo-1625944452553-473f1a3d54e7?w=400', description: 'Boiled eggs in flavourful masala gravy.' },
    { id: 8, name: 'Chicken Tikka', price: 190, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400', description: 'Smoky grilled chicken with Indian spices.' },
    { id: 9, name: 'Fish Curry', price: 170, image: 'https://images.unsplash.com/photo-15994874848170-d11ec9c172f0?w=400', description: 'Fresh fish cooked in spicy curry.' },
    { id: 10, name: 'Mutton Curry', price: 240, image: 'https://images.unsplash.com/photo-1535399833128-d5bd36d1a6b3?w=400', description: 'Tender mutton cooked with aromatic spices.' },
    { id: 11, name: 'Chicken Lollipop', price: 180, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=400', description: 'Crispy chicken lollipops with spicy coating.' },
    { id: 12, name: 'Prawn Fry', price: 200, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400', description: 'Delicious crispy fried prawns.' },
    { id: 13, name: 'Grilled Chicken', price: 280, image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400', description: 'Juicy chicken grilled to perfection.' },
    { id: 14, name: 'Chicken Kebab', price: 170, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400', description: 'Soft and juicy chicken kebabs.' },
    { id: 15, name: 'Fish Tikka', price: 190, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400', description: 'Grilled fish marinated with spices.' },
    { id: 16, name: 'Egg Biryani', price: 130, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400', description: 'Flavourful biryani served with boiled eggs.' },
    { id: 17, name: 'Chicken Shawarma', price: 150, image: 'https://images.unsplash.com/photo-1589302166808-964664d93dc0?w=400', description: 'Middle Eastern style chicken shawarma.' },
    { id: 18, name: 'Mutton Kebab', price: 230, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400', description: 'Delicious grilled mutton kebabs.' },
    { id: 19, name: 'Crab Curry', price: 260, image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400', description: 'Fresh crab cooked in rich spicy gravy.' },
    { id: 20, name: 'Chicken Fried Rice', price: 160, image: 'https://images.unsplash.com/photo-1555977558-2f5a35f4523b?w=400', description: 'Stir-fried rice with delicious chicken.' },
  ];

  // Function to add food to the cart
  const handleAddToCart = (food) => {
    dispatch(addToCart(food));

    // Show success notification
    toast.success(`${food.name} added to cart!`);
  };

  return (
    // Main non-veg container
    <div className="nonveg-container">

      {/* Header section */}
      <div className="nonveg-header">
        <span className="nonveg-subtitle">TASTY & DELICIOUS</span>
        <h1>Delicious Non-Veg Foods</h1>
        <p>Enjoy our mouth-watering non-vegetarian specials!</p>
      </div>

      {/* Display all food cards */}
      <div className="nonveg-grid">

        {/* Loop through the food items */}
        {foods.map((food) => {

          // Check whether the food is already in the cart
          const isInCart = cartItems.some(
            (item) => item.name === food.name
          );

          return (
            // Individual food card
            <div className="nonveg-card" key={food.id}>

              {/* Food image and tag */}
              <div className="nonveg-image">
                <img src={food.image} alt={food.name} />

                <span className="nonveg-tag">
                  Non-Veg Special
                </span>
              </div>

              {/* Food details */}
              <div className="nonveg-details">

                <h3>{food.name}</h3>

                <p className="nonveg-description">
                  {food.description}
                </p>

                {/* Food price and category */}
                <div className="nonveg-bottom">

                  <span className="nonveg-price">
                    ₹{food.price}
                  </span>

                  <span className="nonveg-category">
                    Non-Veg
                  </span>

                </div>

                {/* Add to cart button */}
                <button
                  className={`nonveg-add-btn ${isInCart ? 'nonveg-added-btn' : ''}`}
                  onClick={() => handleAddToCart(food)}
                  disabled={isInCart}
                >
                  {isInCart ? '✓ Added to Cart' : 'Add to Cart'}
                </button>

              </div>
            </div>
          );
        })}

      </div>

      {/* Toast notification container */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

    </div>
  );
}

// Export NonVeg component
export default NonVeg;