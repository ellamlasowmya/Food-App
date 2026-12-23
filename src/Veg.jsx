// Import required libraries and files
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import './Veg.css';
import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from 'react-toastify';

// Veg Component
function Veg() {

  // Get Redux dispatch function
  const dispatch=useDispatch();

  // List of 20 vegetables with price and image
  const vegetables = [
    { name: 'Tomato', price: 30, image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400' },
    { name: 'Potato', price: 25, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400' },
    { name: 'Carrot', price: 40, image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400' },
    { name: 'Onion', price: 35, image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=400' },
    { name: 'Cabbage', price: 30, image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400' },
    { name: 'Broccoli', price: 60, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400' },
    { name: 'Cauliflower', price: 40, image: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=400' },
    { name: 'Capsicum', price: 50, image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400' },
    { name: 'Brinjal', price: 35, image: 'https://images.unsplash.com/photo-1659261200835-a7c66f4a03c0?w=400' },
    { name: 'Cucumber', price: 30, image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=400' },
    { name: 'Spinach', price: 20, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400' },
    { name: 'Green Peas', price: 45, image: 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=400' },
    { name: 'Pumpkin', price: 35, image: 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=400' },
    { name: 'Radish', price: 25, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400' },
    { name: 'Beetroot', price: 40, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400' },
    { name: 'Lady Finger', price: 35, image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=400' },
    { name: 'Garlic', price: 80, image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=400' },
    { name: 'Ginger', price: 70, image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400' },
    { name: 'Bitter Gourd', price: 40, image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400' },
    { name: 'Bottle Gourd', price: 30, image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=400' }
  ];

  return (
    // Main vegetable container
    <div className="veg-container">

      {/* Toast notification container */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Page heading */}
      <h1>Fresh Vegetables</h1>

      {/* Display vegetable cards */}
      <div className="veg-grid">

        {/* Loop through all vegetables */}
        {vegetables.map((veg, index) => (
          // Individual vegetable card
          <div className="veg-card" key={index}>

            {/* Vegetable image */}
            <img src={veg.image} alt={veg.name} />

            {/* Vegetable name */}
            <h2>{veg.name}</h2>

            {/* Vegetable price */}
            <p>Price: ₹{veg.price} / kg</p>

            {/* Add vegetable to cart button */}
            <button onClick={() => {dispatch(addToCart(veg));
                            toast.success(`veg ${veg.name} added to cart successfully!`);}}>  
                addToCart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Export Veg component
export default Veg;