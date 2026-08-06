import { useEffect, useState } from "react";
import {
  getOrders,
  updateOrderStatus,
} from "../../services/adminOrderService";

import "../../styles/adminOrders.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      console.log(err);
      alert("Failed to load orders");
    }
  };

  const handleStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      loadOrders();
    } catch (err) {
      console.log(err);
      alert("Failed to update status");
    }
  };

  return (
    <div className="admin-orders">

      <h1>Manage Orders</h1>

      <table className="orders-table">

        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>

          {orders.length > 0 ? (

            orders.map((order) => (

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

                <td>
                  {new Date(order.created_at).toLocaleString()}
                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td colSpan="5">
                No Orders Found
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default Orders;