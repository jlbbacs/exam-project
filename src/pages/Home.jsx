import React, { useEffect, useState } from "react";
import "../css/home.css";
import { Link } from "react-router-dom";

const Home = () => {
  const [orders, setOrders] = useState([]);
  const [showServices, setShowServices] = useState(true); // State for services visibility

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  // Function to toggle services visibility
  const handleLiftClick = () => {
    setShowServices((prev) => !prev);
  };

  return (
    <div className="home-container">
      {/* HERO TITLE */}
      <div className="hero">
        <h1 className="hero-title">Welcome to our Website</h1>
      </div>

      {/* SERVICES */}
      <div className="services-section">
        <div className="services-header">
          <h2 className="services-title">Services</h2>
          <button className="lift-btn" onClick={handleLiftClick}>
            Lift
          </button>
        </div>

        {showServices && (
          <ul className="services-list">
            <li>Web Development</li>
            <li>SEO Optimization</li>
          </ul>
        )}
      </div>

      {/* ORDER CTA */}
      <Link to="/order">
        <button className="order-btn">Order Now</button>
      </Link>
    </div>
  );
};

export default Home;
