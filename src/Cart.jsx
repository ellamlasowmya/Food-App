// Import Redux hooks
import { useDispatch, useSelector } from "react-redux";

// Import toast notifications
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Import Cart CSS
import "./Cart.css";

// Import Cart Actions
import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart
} from "./CartSlice";

// Import QR Code
import {QRCode} from "react-qr-code";

// Cart Component
function Cart() {

  // Get cart items from Redux store
  const cartItems = useSelector((state) => state.cart);

  // Calculate total amount
  let totalAmount = cartItems.reduce( (total, item)=> total + (item.price * item.quantity), 0);

  // Initialize Redux dispatch
  const dispatch = useDispatch();

  // Calculate total price of all items
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      {/* Cart Heading */}
      <h1>My Cart Details</h1>

      {/* Display Notifications */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Check Whether Cart is Empty */}
      {cartItems.length === 0 ? (

        <h2>Your Cart is Empty</h2>

      ) : (

        <>

          {/* Display Cart Items */}
          {cartItems.map((item, index) => (

            <div className="cart-card" key={index}>

              {/* Display Item Image and Name */}
              <img src={item.image} alt={item.name} />

              <h2>{item.name}</h2>

              {/* Display Item Price */}
              <p>Price: ₹{item.price} / kg</p>

              {/* Quantity Update Buttons */}
              <div className="quantity-buttons">

                {/* Decrease Quantity */}
                <button
                  onClick={() => {
                    dispatch(decrementQuantity(item));
                    toast.info("Quantity decreased!");
                  }}
                  disabled={item.quantity === 1}
                >
                  
                </button>

                {/* Display Current Quantity */}
                <span>{item.quantity}</span>

                {/* Increase Quantity */}
                <button
                  onClick={() => {
                    dispatch(incrementQuantity(item));
                    toast.success("Quantity increased!");
                  }}
                >
                  +
                </button>

              </div>

              {/* Display Item Total */}
              <p>
                Total: ₹{item.price * item.quantity}
              </p>

              {/* Remove Item from Cart */}
              <button
                onClick={() => {
                  dispatch(removeFromCart(item));
                  toast.error(`${item.name} removed from cart!`);
                }}
              >
                Remove
              </button>

            </div>

          ))}

          {/* Display Grand Total */}
          <h2>Grand Total: ₹{totalPrice}</h2>

          {/* Clear All Cart Items */}
          <button
            onClick={() => {
              dispatch(clearCart());
              toast.success("Cart cleared successfully!");
            }}
          >
            Clear Cart
          </button>

        </>

      )}

      {/* Display Total Amount */}
      <h1>The total Amount {totalAmount} </h1>

      {/* Generate UPI Payment QR Code */}
      <QRCode value = {`upi://pay?pa=sowmyaellamla@oksbi&pn=Indian Food&am=${totalAmount.toFixed(2)}&cu=INR`} />

    </div>
  );
}

// Export Cart Component
export default Cart;