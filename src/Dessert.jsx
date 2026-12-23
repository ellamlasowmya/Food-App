// Import React and Redux hooks
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

// Import Add to Cart action
import { addToCart } from './CartSlice';

// Import Toast Notifications
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import Dessert CSS
import './Dessert.css';

// Dessert Component
function Dessert() {

  // Initialize Redux Dispatch
  const dispatch = useDispatch();

  // Get Cart Items from Redux Store
  const cartItems = useSelector((state) => state.cart) || [];

  // List of Dessert Items
  const desserts = [
    { id: 1, name: 'Gulab Jamun', price: 60, image: 'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=500', description: 'Soft milk dumplings soaked in sugar syrup.' },
    { id: 2, name: 'Rasmalai', price: 80, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500', description: 'Creamy dessert with soft cheese balls.' },
    { id: 3, name: 'Chocolate Cake', price: 120, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500', description: 'Rich and delicious chocolate cake.' },
    { id: 4, name: 'Black Forest Cake', price: 140, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500', description: 'Chocolate cake decorated with cherries.' },
    { id: 5, name: 'Vanilla Ice Cream', price: 50, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500', description: 'Classic creamy vanilla ice cream.' },
    { id: 6, name: 'Chocolate Brownie', price: 90, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500', description: 'Soft and fudgy chocolate brownie.' },
    { id: 7, name: 'Cheesecake', price: 150, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500', description: 'Smooth and creamy cheesecake.' },
    { id: 8, name: 'Donut', price: 45, image: 'https://images.unsplash.com/photo-1551024606-0bccb2c1c8b3?w=500', description: 'Fresh donut with delicious glaze.' },
    { id: 9, name: 'Cupcake', price: 55, image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500', description: 'Soft cupcake topped with cream.' },
    { id: 10, name: 'Apple Pie', price: 110, image: 'https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=500', description: 'Classic pie filled with sweet apples.' },
    { id: 11, name: 'Waffles', price: 100, image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500', description: 'Crispy waffles with sweet toppings.' },
    { id: 12, name: 'Pancakes', price: 90, image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500', description: 'Fluffy pancakes served with syrup.' },
    { id: 13, name: 'Tiramisu', price: 160, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500', description: 'Italian coffee-flavoured dessert.' },
    { id: 14, name: 'Kulfi', price: 40, image: 'https://images.unsplash.com/photo-15014446529957-6226bd447c46?w=500', description: 'Traditional Indian frozen dessert.' },
    { id: 15, name: 'Falooda', price: 90, image: 'https://images.unsplash.com/photo-1488900128323-2150393a07e?w=500', description: 'Refreshing dessert with vermicelli and ice cream.' },
    { id: 16, name: 'Carrot Halwa', price: 70, image: 'https://images.unsplash.com/photo-1605197161470-5d5e7b4b3f4d?w=500', description: 'Traditional sweet carrot halwa.' },
    { id: 17, name: 'Kaju Katli', price: 100, image: 'https://images.unsplash.com/photo-1605197161470-5d5e7b4b3f4d?w=500', description: 'Rich Indian cashew sweet.' },
    { id: 18, name: 'Fruit Salad', price: 80, image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500', description: 'Fresh seasonal fruit salad.' },
    { id: 19, name: 'Macarons', price: 120, image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500', description: 'Colourful French almond cookies.' },
    { id: 20, name: 'Chocolate Mousse', price: 110, image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500', description: 'Light and creamy chocolate mousse.' }
  ];

  // Add Dessert to Cart
  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="dessert-container">

      {/* Dessert Heading */}
      <div className="dessert-header">
        <span className="dessert-subtitle">SWEET MOMENTS</span>
        <h1>Delicious Desserts</h1>
        <p>End your meal with something sweet and special!</p>
      </div>

      {/* Display Dessert Cards */}
      <div className="dessert-grid">
        {desserts.map((item) => {

          // Check Whether Dessert is Already in Cart
          const isInCart = cartItems.some(
            (cartItem) => cartItem.name === item.name
          );

          return (
            <div className="dessert-card" key={item.id}>

              {/* Dessert Image */}
              <div className="dessert-image">
                <img src={item.image} alt={item.name} />
                <span className="dessert-tag">Sweet Treat</span>
              </div>

              {/* Dessert Details */}
              <div className="dessert-details">
                <h3>{item.name}</h3>

                {/* Dessert Description */}
                <p className="dessert-description">
                  {item.description}
                </p>

                {/* Display Price and Category */}
                <div className="dessert-bottom">
                  <span className="dessert-price">
                    ₹{item.price}
                  </span>

                  <span className="dessert-category">
                    Dessert
                  </span>
                </div>

                {/* Add to Cart Button */}
                <button
                  className={`add-btn ${isInCart ? 'added-btn' : ''}`}
                  onClick={() => handleAddToCart(item)}
                  disabled={isInCart}
                >
                  {isInCart ? '✓ Added to Cart' : 'Add to Cart'}
                </button>

              </div>
            </div>
          );
        })}
      </div>

      {/* Display Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

    </div>
  );
}

// Export Dessert Component
export default Dessert;