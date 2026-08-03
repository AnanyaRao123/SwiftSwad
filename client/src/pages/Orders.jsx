import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getOrders } from "../services/orderService";
import "../styles/orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await getOrders(user.user_id);
      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="orders-container">
        <h2 className="orders-title">📦 My Orders</h2>

        {orders.length === 0 ? (
          <p className="empty-orders">
            No orders found.
          </p>
        ) : (
          orders.map((order) => (
            <div
              key={order.order_id}
              className="order-card"
            >
              <h3>Order #{order.order_id}</h3>
              <p>Total: ₹{order.total_amount}</p>
              <p>Status: {order.status}</p>
              <p>
                Date:{" "}
                {new Date(order.created_at).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Orders;