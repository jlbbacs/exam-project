import React, { useState } from "react";
import "../css/orderpage.css"; 

const OrderPage = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [billByOther, setBillByOther] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  if (!user || !user.loggedIn) {
    return <p>Please login first.</p>;
  }

  const handleSubmit = () => {
    if (!billByOther && !email) {
      alert("Email is mandatory if you make the order.");
      return;
    }

    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const newOrder = { name, phone, email };

    existingOrders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(existingOrders));

    alert("Submit Success!");

    setName("");
    setPhone("");
    setEmail("");
    setBillByOther(false);
  };

  return (
    <div className="order-wrapper">
      <div className="order-card">
        <h2>Order Form</h2>

        <div className="form-group">
          <label>Name:</label>
          <input
            value={name}
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            checked={billByOther}
            onChange={(e) => setBillByOther(e.target.checked)}
          />
          <label>Bill made by someone else?</label>
        </div>

        <div className="form-group">
          <label>Phone Number:</label>
          <input
            type="number"
            value={phone}
            placeholder="Enter your phone"
            onChange={(e) => setPhone(e.target.value)}
          
          />
        </div>

        {!billByOther && (
          <div className="form-group">
            <label>Email:</label>
            <input
              value={email}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        )}

        <button className="submit-btn" onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
};

export default OrderPage;
