import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getFoods,
  deleteFood,
} from "../../services/adminFoodService";

function Foods() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    const data = await getFoods();
    setFoods(data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this food?")) return;

    await deleteFood(id);
    loadFoods();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Food Management</h2>

      <Link to="/admin/add-food">
        <button>Add Food</button>
      </Link>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {foods.map((food) => (
            <tr key={food.food_id}>
              <td>{food.food_id}</td>
              <td>{food.name}</td>
              <td>₹{food.price}</td>
              <td>{food.category}</td>
              <td>{food.rating}</td>

              <td>
                <Link to={`/admin/edit-food/${food.food_id}`}>
                  <button>Edit</button>
                </Link>

                <button
                  onClick={() => handleDelete(food.food_id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Foods;