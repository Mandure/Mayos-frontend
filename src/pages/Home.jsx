//Home.jsx
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1 className="hero-title">Welcome to Mayos Kids</h1>
        <p className="hero-sub">
          Cute, stylish and affordable kids clothes
        </p>
        <p className="hero-sub1">
  Our website is currently under maintenance. If you find any issues, please
  report them via the Contact page.
</p>


        <Link to="/products" className="hero-btn">
          Explore Products
        </Link>
      </div>
    </div>
  );
}

export default Home;
