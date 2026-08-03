import db from "../config/db.js";

export const addToCart = (req, res) => {
  const { user_id, food_id } = req.body;

  if (!user_id || !food_id) {
    return res.status(400).json({
      message: "User ID and Food ID are required",
    });
  }

  const checkQuery =
    "SELECT * FROM cart WHERE user_id = ? AND food_id = ?";

  db.query(checkQuery, [user_id, food_id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (result.length > 0) {
      const updateQuery =
        "UPDATE cart SET quantity = quantity + 1 WHERE user_id = ? AND food_id = ?";

      db.query(updateQuery, [user_id, food_id], (err) => {
        if (err) {
          return res.status(500).json(err);
        }

        return res.json({
          message: "Quantity Updated",
        });
      });
    } else {
      const insertQuery =
        "INSERT INTO cart(user_id, food_id, quantity) VALUES(?, ?, 1)";

      db.query(insertQuery, [user_id, food_id], (err) => {
        if (err) {
          return res.status(500).json(err);
        }

        return res.json({
          message: "Item Added To Cart",
        });
      });
    }
  });
};
export const getCart = (req, res) => {
  const user_id = req.params.user_id;

  const query = `
    SELECT
      c.cart_id,
      c.quantity,
      f.food_id,
      f.name,
      f.price,
      f.image
    FROM cart c
    JOIN foods f ON c.food_id = f.food_id
    WHERE c.user_id = ?
  `;

  db.query(query, [user_id], (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch cart",
        error: err,
      });
    }

    res.status(200).json(results);
  });
};
export const removeFromCart = (req, res) => {
  const cart_id = req.params.cart_id;

  const query = "DELETE FROM cart WHERE cart_id = ?";

  db.query(query, [cart_id], (err) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to remove item",
        error: err,
      });
    }

    res.json({
      message: "Item removed successfully",
    });
  });
};
export const increaseQuantity = (req, res) => {
  const { cart_id } = req.params;

  const query = `
    UPDATE cart
    SET quantity = quantity + 1
    WHERE cart_id = ?
  `;

  db.query(query, [cart_id], (err) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to increase quantity",
        error: err,
      });
    }

    res.json({
      message: "Quantity Increased",
    });
  });
};

export const decreaseQuantity = (req, res) => {
  const { cart_id } = req.params;

  const query = `
    UPDATE cart
    SET quantity = quantity - 1
    WHERE cart_id = ? AND quantity > 1
  `;

  db.query(query, [cart_id], (err) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to decrease quantity",
        error: err,
      });
    }

    res.json({
      message: "Quantity Decreased",
    });
  });
};