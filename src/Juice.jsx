import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from './CartSlice';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Juice.css';

// Juice Component
function Juice() {

  // Get dispatch function and cart items from Redux
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart) || [];

  // List of 20 juice and shake items
  const juices = [
    {
      id: 1,
      name: 'Orange Juice',
      price: 50,
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500',
      description: 'Freshly squeezed oranges packed with vitamin C.'
    },
    {
      id: 2,
      name: 'Mango Juice',
      price: 60,
      image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500',
      description: 'Sweet and refreshing juice made from ripe mangoes.'
    },
    {
      id: 3,
      name: 'Watermelon Juice',
      price: 45,
      image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500',
      description: 'Cool and hydrating watermelon juice.'
    },
    {
      id: 4,
      name: 'Pineapple Juice',
      price: 55,
      image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=500',
      description: 'Tangy tropical pineapple juice.'
    },
    {
      id: 5,
      name: 'Apple Juice',
      price: 60,
      image: 'https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=500',
      description: 'Naturally sweet juice made from fresh apples.'
    },
    {
      id: 6,
      name: 'Grape Juice',
      price: 65,
      image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500',
      description: 'Delicious grape juice with a rich fruity taste.'
    },
    {
      id: 7,
      name: 'Pomegranate Juice',
      price: 80,
      image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=500',
      description: 'Fresh pomegranate juice with natural goodness.'
    },
    {
      id: 8,
      name: 'Lemon Juice',
      price: 30,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500',
      description: 'Refreshing lemon drink with a tangy flavour.'
    },
    {
      id: 9,
      name: 'Mosambi Juice',
      price: 50,
      image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500',
      description: 'Fresh sweet lime juice for a refreshing experience.'
    },
    {
      id: 10,
      name: 'Carrot Juice',
      price: 55,
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=500',
      description: 'Healthy carrot juice rich in natural nutrients.'
    },
    {
      id: 11,
      name: 'Beetroot Juice',
      price: 60,
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=500',
      description: 'Nutritious beetroot drink with an earthy flavour.'
    },
    {
      id: 12,
      name: 'Strawberry Juice',
      price: 75,
      image: 'https://images.unsplash.com/photo-1518635017498-87f514b751ba?w=500',
      description: 'Sweet strawberry juice with a fruity aroma.'
    },
    {
      id: 13,
      name: 'Kiwi Juice',
      price: 80,
      image: 'https://images.unsplash.com/photo-1585059895524-72359e06133a?w=500',
      description: 'Fresh kiwi drink with a sweet and tangy taste.'
    },
    {
      id: 14,
      name: 'Guava Juice',
      price: 50,
      image: 'https://images.unsplash.com/photo-1536511132770-e5058c5e8c46?w=500',
      description: 'Tropical guava juice with a smooth texture.'
    },
    {
      id: 15,
      name: 'Papaya Juice',
      price: 55,
      image: 'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=500',
      description: 'Smooth and naturally sweet papaya juice.'
    },
    {
      id: 16,
      name: 'Banana Shake',
      price: 65,
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500',
      description: 'Creamy banana milkshake made with fresh bananas.'
    },
    {
      id: 17,
      name: 'Chocolate Shake',
      price: 90,
      image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500',
      description: 'Rich chocolate milkshake for chocolate lovers.'
    },
    {
      id: 18,
      name: 'Vanilla Milkshake',
      price: 80,
      image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500',
      description: 'Creamy vanilla milkshake with a classic flavour.'
    },
    {
      id: 19,
      name: 'Mixed Fruit Juice',
      price: 85,
      image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500',
      description: 'A delicious combination of fresh seasonal fruits.'
    },
    {
      id: 20,
      name: 'Coconut Water',
      price: 40,
      image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500',
      description: 'Naturally refreshing coconut water.'
    }
  ];

  // Function to add juice to the cart
  const handleAddToCart = (item) => {

    dispatch(addToCart({
      ...item,
      quantity: 1
    }));

    // Show success notification
    toast.success(`${item.name} added to cart!`);
  };

  return (

    // Main juice container
    <div className="juice-container">

      {/* Toast notification container */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

      {/* Juice page heading */}
      <div className="juice-header">

        <h1>Fresh & Healthy Juices</h1>

        <p>
          Refresh yourself with our delicious collection
          of fresh juices, shakes and healthy drinks.
        </p>

      </div>

      {/* Display all juice cards */}
      <div className="juice-grid">

        {juices.map((item) => {

          // Check whether the juice is already in the cart
          const isAdded = cartItems.some(
            (cartItem) => cartItem.name === item.name
          );

          return (

            // Individual juice card
            <div className="juice-card" key={item.id}>

              {/* Juice image and tag */}
              <div className="juice-image">

                <img
                  src={item.image}
                  alt={item.name}
                />

                <span className="juice-tag">
                  Fresh Drink
                </span>

              </div>

              {/* Juice details */}
              <div className="juice-details">

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                {/* Juice price and category */}
                <div className="juice-bottom">

                  <span className="juice-price">
                    ₹{item.price}
                  </span>

                  <span className="juice-category">
                    Juice
                  </span>

                </div>

                {/* Add to cart button */}
                <button
                  className="juice-cart-btn"
                  onClick={() => handleAddToCart(item)}
                  disabled={isAdded}
                >
                  {isAdded ? 'Added to Cart ✓' : 'Add to Cart'}
                </button>

              </div>

            </div>

          );

        })}

      </div>

    </div>

  );

}

// Export Juice component
export default Juice;