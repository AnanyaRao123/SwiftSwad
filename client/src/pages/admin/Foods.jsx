import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getFoods,
  deleteFood,
} from "../../services/adminFoodService";

import "../../styles/adminFoods.css";

function Foods() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      const data = await getFoods();
      setFoods(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load foods");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food?"
    );

    if (!confirmDelete) return;

    try {
      const response = await deleteFood(id);
      alert(response.message);
      loadFoods();
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  return (
    <div className="admin-foods">

      <div className="foods-header">

        <h1>Food Management</h1>

        <Link to="/admin/add-food">
          <button className="add-food-btn">
            + Add Food
          </button>
        </Link>

      </div>

      <table className="foods-table">

        <thead>

          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {foods.length > 0 ? (

            foods.map((food) => (

              <tr key={food.food_id}>

                <td>{food.food_id}</td>

                <td>
                  <img
                    src={`/images/${food.image}`}
                    alt={food.name}
                    className="food-img"
                  />
                </td>

                <td>{food.name}</td>

                <td>₹{food.price}</td>

                <td>{food.category}</td>

                <td>⭐ {food.rating}</td>

                <td>

                  <Link to={`/admin/edit-food/${food.food_id}`}>
                    <button className="edit-btn">
                      Edit
                    </button>
                  </Link>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(food.food_id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td colSpan="7">
                No foods available.
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default Foods;