import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./components/Login";
import ListItems from "./components/ListItems"; // We will create this next

function App() {
  // Check for an existing token to determine if the user is already logged in
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("userToken"),
  );

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userID");
    setIsLoggedIn(false);
  };

  return (
    <div id="root">
      {" "}
      {/* Changed to id="root" to match CSS */}
      <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      <main className="main-content">
        {/* Placeholder for a professional welcome area or hero section */}
        {!isLoggedIn && (
          <section className="banner-section">
            <h1 className="banner-title">
              Welcome to MyCart E-commerce Portal!
            </h1>
            <p className="banner-text">
              Discover amazing products and enjoy a seamless shopping
              experience. Please log in to continue or register for a new
              account.
            </p>
            {/* If you have a separate registration component, you could link it here */}
          </section>
        )}

        {/* 1. Show Login screen if not logged in */}
        {!isLoggedIn && <Login onLoginSuccess={handleLoginSuccess} />}

        {/* 2. Show List Items screen if logged in */}
        {isLoggedIn && <ListItems />}

        {/* Sample Product Card for demonstration of new styles */}
        {!isLoggedIn && ( // Only show if not logged in, to demonstrate design
          <section>
            <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>
              Featured Product
            </h2>
            <div
              className="card"
              style={{ maxWidth: "400px", margin: "0 auto" }}
            >
              <img
                src="https://via.placeholder.com/300x200?text=Product+Image"
                alt="Sample Product"
                className="product-image"
              />
              <h3>Stylish Smartwatch</h3>
              <p>
                Stay connected and track your fitness with our latest
                smartwatch. Elegant design, long-lasting battery, and all your
                essential features.
              </p>
              <button>View Details</button>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
