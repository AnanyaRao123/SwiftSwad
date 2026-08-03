import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addFood } from "../../services/adminFoodService";

function AddFood() {
  const navigate = useNavigate();

  const [food, setFood] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    rating: "",
  });

  const handleChange = (e) => {
    setFood({
      ...food,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addFood(food);
      alert("Food Added Successfully");
      navigate("/admin/foods");
    } catch (error) {
      console.error(error);
      alert("Failed to add food");
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h2>Add New Food</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Food Name"
          value={food.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          value={food.description}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={food.price}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={food.category}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="image"
          placeholder="Image File Name (pizza.jpg)"
          value={food.image}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          step="0.1"
          name="rating"
          placeholder="Rating"
          value={food.rating}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          Add Food
        </button>
      </form>
    </div>
  );
}

export default AddFood;