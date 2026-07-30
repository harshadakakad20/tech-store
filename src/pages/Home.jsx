import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="hero-image">

  <img
    src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
    alt="Laptop and Electronics"
  />

</div>
      <div className="hero">
        <h1>Welcome to TechStore</h1>

        <p>
          Buy the latest laptops, mobiles, headphones and accessories
          at the best prices.
        </p>

        <Link to="/products">
          <button className="shop-btn">Shop Now</button>
        </Link>
      </div>
    </section>
  );
}

export default Home;