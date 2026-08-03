import db from "../config/db.js";

export const getAllFoods = (req, res) => {
  const query = "SELECT * FROM foods";

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch foods",
        error: err,
      });
    }

    res.status(200).json(results);
  });
};