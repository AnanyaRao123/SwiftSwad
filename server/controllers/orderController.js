import db from "../config/db.js";

export const placeOrder = (req, res) => {
  const { user_id } = req.body;

  if (!user_id) {
    return res.status(400).json({
      message: "User ID is required",
    });
  }

  const cartQuery = `
    SELECT c.food_id, c.quantity, f.price
    FROM cart c
    JOIN foods f ON c.food_id = f.food_id
    WHERE c.user_id = ?
  `;

  db.query(cartQuery, [user_id], (err, cartItems) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (cartItems.length === 0) {
      return res.status(400).json({
        message: "Cart is empty",
      });
    }

    const totalAmount = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const orderQuery =
      "INSERT INTO orders (user_id, total_amount) VALUES (?, ?)";

    db.query(orderQuery, [user_id, totalAmount], (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      const orderId = result.insertId;

      const values = cartItems.map((item) => [
        orderId,
        item.food_id,
        item.quantity,
        item.price,
      ]);

      const orderItemsQuery = `
        INSERT INTO order_items
        (order_id, food_id, quantity, price)
        VALUES ?
      `;

      db.query(orderItemsQuery, [values], (err) => {
        if (err) {
          return res.status(500).json(err);
        }

        db.query(
          "DELETE FROM cart WHERE user_id = ?",
          [user_id],
          (err) => {
            if (err) {
              return res.status(500).json(err);
            }

            res.json({
              message: "Order placed successfully",
              order_id: orderId,
            });
          }
        );
      });
    });
  });
};
export const getOrders = (req, res) => {
  const { user_id } = req.params;

  const query = `
    SELECT
      order_id,
      total_amount,
      status,
      created_at
    FROM orders
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;

  db.query(query, [user_id], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch orders",
        error: err,
      });
    }

    res.json(results);
  });
};