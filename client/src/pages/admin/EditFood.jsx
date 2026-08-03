import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getFoodById,
  updateFood,
} from "../../services/adminFoodService";

function EditFood() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [food, setFood] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    rating: "",
  });

  useEffect(() => {
    loadFood();
  }, []);

  const loadFood = async () => {
    const data = await getFoodById(id);
    setFood(data);
  };

  const handleChange = (e) => {
    setFood({
      ...food,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateFood(id, food);

    alert("Food Updated Successfully");

    navigate("/admin/foods");
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h2>Edit Food</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={food.name}
          onChange={handleChange}
          placeholder="Food Name"
        />

        <br /><br />

        <textarea
          name="description"
          value={food.description}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="price"
          value={food.price}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="category"
          value={food.category}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="image"
          value={food.image}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="rating"
          value={food.rating}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Update Food
        </button>
      </form>
    </div>
  );
}

export default EditFood;