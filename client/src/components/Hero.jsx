import "../styles/hero.css";
import heroImage from "../assets/images/hero.jfif";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Delicious Food Delivered To Your Doorstep</h1>

        <p>
          Order your favorite meals from the best restaurants near you.
        </p>

        <button
          className="hero-btn"
          onClick={() =>
            document.getElementById("menu").scrollIntoView({
              behavior: "smooth",
            })
          }
        >
          Order Now
        </button>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Food Delivery" />
      </div>
    </section>
  );
}

export default Hero;