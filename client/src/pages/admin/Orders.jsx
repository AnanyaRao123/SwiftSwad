import { useEffect, useState } from "react";
import {
  getOrders,
  updateOrderStatus,
} from "../../services/adminOrderService";

function Orders() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatus = async (id, status) => {
    await updateOrderStatus(id, status);
    loadOrders();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Manage Orders</h2>

      <table border="1" cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>User</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.order_id}>
              <td>{order.order_id}</td>
              <td>{order.name}</td>
              <td>₹{order.total_amount}</td>
              <td>
                <select
                  value={order.status}
                  onChange={(e) =>
                    handleStatus(order.order_id, e.target.value)
                  }
                >
                  <option>Pending</option>
                  <option>Preparing</option>
                  <option>Out for Delivery</option>
                  <option>Delivered</option>
                </select>
              </td>
              <td>{new Date(order.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;