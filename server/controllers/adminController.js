import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const adminLogin = (req, res) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM admin WHERE email = ?";

  db.query(query, [email], async (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
        error: err,
      });
    }

    if (result.length === 0) {
      return res.status(401).json({
        message: "Invalid Email or Password",
      });
    }

    const admin = result[0];

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Email or Password",
      });
    }

    const token = jwt.sign(
      {
        admin_id: admin.admin_id,
        email: admin.email,
        role: "admin",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Admin Login Successful",
      token,
      admin: {
        admin_id: admin.admin_id,
        name: admin.name,
        email: admin.email,
      },
    });
  });
};
export const getAllFoods = (req, res) => {
  db.query("SELECT * FROM foods ORDER BY food_id DESC", (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch foods",
        error: err,
      });
    }

    res.json(result);
  });
};
export const addFood = (req, res) => {
  const { name, description, price, category, image, rating } = req.body;

  const query = `
    INSERT INTO foods
    (name, description, price, category, image, rating)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [name, description, price, category, image, rating],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to add food",
          error: err,
        });
      }

      res.json({
        message: "Food Added Successfully",
      });
    }
  );
};
export const updateFood = (req, res) => {
  const { id } = req.params;
  const { name, description, price, category, image, rating } = req.body;

  const query = `
    UPDATE foods
    SET
      name=?,
      description=?,
      price=?,
      category=?,
      image=?,
      rating=?
    WHERE food_id=?
  `;

  db.query(
    query,
    [name, description, price, category, image, rating, id],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: "Update Failed",
          error: err,
        });
      }

      res.json({
        message: "Food Updated Successfully",
      });
    }
  );
};
export const deleteFood = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM foods WHERE food_id=?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: "Delete Failed",
          error: err,
        });
      }

      res.json({
        message: "Food Deleted Successfully",
      });
    }
  );
};
export const getFoodById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM foods WHERE food_id = ?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database Error",
          error: err,
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Food not found",
        });
      }

      res.json(result[0]);
    }
  );
};
export const getAllOrders = (req, res) => {
  const query = `
  SELECT
    orders.order_id,
    users.name,
    orders.total_amount,
    orders.status,
    orders.created_at
  FROM orders
  JOIN users ON orders.user_id = users.user_id
  ORDER BY orders.created_at DESC
`;

  db.query(query, (err, result) => {
    if (err) {
      console.log("MySQL Error:", err);   // <-- Add this
      return res.status(500).json({
        message: "Failed to fetch orders",
        error: err,
      });
    }

    res.json(result);
  });
};
export const updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.query(
    "UPDATE orders SET status=? WHERE order_id=?",
    [status, id],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: "Status Update Failed",
          error: err,
        });
      }

      res.json({
        message: "Order Status Updated",
      });
    }
  );
};
export const getAllUsers = (req, res) => {
  db.query(
    `
    SELECT
      user_id,
      name,
      email,
      phone,
      address,
      created_at
    FROM users
    ORDER BY created_at DESC
    `,
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to fetch users",
          error: err,
        });
      }

      res.json(result);
    }
  );
};