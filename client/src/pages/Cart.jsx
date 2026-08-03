import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  getCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../services/cartService";
import "../styles/cart.css";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../services/orderService";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      loadCart();
    }
  }, []);

  const loadCart = async () => {
    try {
      const data = await getCart(user.user_id);
      setCartItems(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRemove = async (cartId) => {
    try {
      const response = await removeFromCart(cartId);
      alert(response.message);
      loadCart();
    } catch (error) {
      console.error(error);
    }
  };

  const handleIncrease = async (cartId) => {
    try {
      const response = await increaseQuantity(cartId);
      console.log(response.message);
      loadCart();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDecrease = async (cartId) => {
    try {
      const response = await decreaseQuantity(cartId);
      console.log(response.message);
      loadCart();
    } catch (error) {
      console.error(error);
    }
  };
  
  const handleCheckout = async () => {
    try {
      const response = await placeOrder(user.user_id);

      alert(response.message);

      loadCart();

      navigate("/orders");
    } catch (error) {
      console.error(error);
      alert("Failed to place order");
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div className="cart-container">
        <h2 className="cart-title">🛒 My Cart</h2>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.cart_id} className="cart-card">
                <div className="cart-info">
                  <h3>{item.name}</h3>

                  <p>
                    <strong>Price:</strong> ₹{item.price}
                  </p>

                  <p>
                    <strong>Subtotal:</strong> ₹
                    {item.price * item.quantity}
                  </p>

                  <div className="quantity-box">
                    <button
                      className="quantity-btn"
                      onClick={() => handleDecrease(item.cart_id)}
                    >
                      −
                    </button>

                    <span className="quantity">
                      {item.quantity}
                    </span>

                    <button
                      className="quantity-btn"
                      onClick={() => handleIncrease(item.cart_id)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.cart_id)}
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="total-box">
              <h2>Total: ₹{total}</h2>

              <button
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;