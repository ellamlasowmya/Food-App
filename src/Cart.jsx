
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Cart.css";

import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart
} from "./CartSlice";
import {QRCode} from "react-qr-code";

function Cart() {

  const cartItems = useSelector((state) => state.Cart);
  let totalAmount = cartItems.reduce( (total, item)=> total + (item.price * item.quantity), 0);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      <h1>My Cart Details</h1>

      <ToastContainer position="top-right" autoClose={2000} />

      {cartItems.length === 0 ? (

        <h2>Your Cart is Empty</h2>

      ) : (

        <>

          {cartItems.map((item, index) => (

            <div className="cart-card" key={index}>

              <img src={item.image} alt={item.name} />

              <h2>{item.name}</h2>

              <p>Price: ₹{item.price} / kg</p>

              <div className="quantity-buttons">

                <button
                  onClick={() => {
                    dispatch(decrementQuantity(item));
                    toast.info("Quantity decreased!");
                  }}
                  disabled={item.quantity === 1}
                >
                  
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => {
                    dispatch(incrementQuantity(item));
                    toast.success("Quantity increased!");
                  }}
                >
                  +
                </button>

              </div>

              <p>
                Total: ₹{item.price * item.quantity}
              </p>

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

          <h2>Grand Total: ₹{totalPrice}</h2>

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
      <h1>The total Amount {totalAmount} </h1>
      <QRCode value = {`upi://pay?pa=sowmyaellamla@oksbi&pn=Indian Food&am=${totalAmount.toFixed(2)}&cu=INR`} />

    </div>
  );
}

export default Cart;
