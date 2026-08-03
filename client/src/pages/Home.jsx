import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FoodCard from "../components/FoodCard";
import Footer from "../components/Footer";
import { getAllFoods } from "../services/foodService";

function Home() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      const data = await getAllFoods();
      setFoods(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <Hero />

      <Categories />

      <section
        id="menu"
        style={{
          padding: "60px 40px",
          backgroundColor: "#f8f8f8",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "40px",
            color: "#ff5722",
            fontSize: "36px",
          }}
        >
          Our Menu
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "25px",
          }}
        >
          {foods.map((food) => (
            <FoodCard
              key={food.food_id}
              food={food}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;