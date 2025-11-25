import React from "react";
function Header({ isLoggedIn, onLogout }) {
  return (
    <header className="header">
      <a href="/" className="logo shop-logo">
        MyBucket
      </a>
      <nav className="nav-links">
        <a href="/shop">
          Shop <span className="dropdown-arrow"></span>
        </a>
        <a href="/on-sale">On Sale</a>
        <a href="/new-arrivals">New Arrivals</a>
        <a href="/brands">Brands</a>
      </nav>
      <div className="header-actions">
        <div className="cart-icon-container">🛒</div>
      </div>
    </header>
  );
}

export default Header;
