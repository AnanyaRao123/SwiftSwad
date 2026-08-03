import "../styles/foodcard.css";
import { addToCart } from "../services/cartService";

function FoodCard({ food }) {

  const user = JSON.parse(localStorage.getItem("user"));

  const handleAddToCart = async () => {
    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      const response = await addToCart(user.user_id, food.food_id);
      alert(response.message);
    } catch (error) {
      console.error(error);
      alert("Failed to add item to cart");
    }
  };

  return (
    <div className="food-card">
      <img
        src={`/images/${food.image}`}
        alt={food.name}
        className="food-image"
      />

      <h3>{food.name}</h3>

      <p>{food.description}</p>

      <h4>₹{food.price}</h4>

      <p>⭐ {food.rating}</p>

      <button onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default FoodCard;