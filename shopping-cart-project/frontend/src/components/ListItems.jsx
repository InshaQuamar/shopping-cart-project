import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:8080";

// Helper function to get the authentication token
const getAuthHeaders = () => {
  return {
    headers: {
      Authorization: localStorage.getItem("userToken"),
    },
  };
};

function ListItems() {
  const [items, setItems] = useState([]);
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const [message, setMessage] = useState(""); // Used for toasts/alerts

  // --- Data Fetching ---
  useEffect(() => {
    fetchItems();
    fetchCartCount();
  }, []);

  const fetchItems = async () => {
    try {
      // GET /items (Public route, but we still use headers if available)
      const response = await axios.get(
        `${API_BASE_URL}/items`,
        getAuthHeaders(),
      );
      setItems(response.data.items || []);
      setMessage(""); // Clear any previous error messages
    } catch (error) {
      console.error("Error fetching items:", error);
      setMessage("Failed to load items.");
    }
  };

  const fetchCartCount = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/carts`,
        getAuthHeaders(),
      );
      const count = response.data.cart_items_count || 0;
      setCartItemsCount(count);
    } catch (error) {
      // Cart might not exist yet, set count to 0
      setCartItemsCount(0);
    }
  };

  // --- 1. Add Item to Cart ---
  const handleAddItemToCart = async (itemId, itemName) => {
    try {
      // Clicking on an item should add that item to the cart.
      const response = await axios.post(
        `${API_BASE_URL}/carts`,
        { item_id: itemId },
        getAuthHeaders(),
      );
      setMessage(`Added ${itemName} to cart!`);
      // Refresh cart count after adding item
      fetchCartCount();
    } catch (error) {
      const errorMessage =
        error.response?.data?.error || "Failed to add item to cart.";
      setMessage(`Error: ${errorMessage}`);
    }
  };

  // --- 2. Checkout / Place Order ---
  const handleCheckout = async () => {
    try {
      // On clicking the checkout button, the cart should get converted to an order.
      await axios.post(`${API_BASE_URL}/orders`, {}, getAuthHeaders());

      // Show Order successful and refresh the items screen.
      window.alert("Order successful!");
      setMessage("Order successful! Your cart is now empty.");
      setCartItemsCount(0); // Reset cart count after checkout
      fetchItems(); // Optional: Refresh the list or app state
    } catch (error) {
      const errorMessage =
        error.response?.data?.error || "Checkout failed. Cart may be empty.";
      window.alert(`Checkout failed: ${errorMessage}`);
    }
  };

  // --- 3a. View Cart ---
  const handleViewCart = async () => {
    try {
      // Clicking on this button should show all the cart items (i.e. cart_id, item_id) in a toast or window.alert().
      const response = await axios.get(
        `${API_BASE_URL}/carts`,
        getAuthHeaders(),
      );

      const cartItems = response.data.cart?.CartItems || [];

      if (cartItems.length > 0) {
        const itemDetails = cartItems
          .map((item) => `(Cart ID: ${item.cart_id}, Item ID: ${item.item_id})`)
          .join("\n");
        window.alert(`🛒 Cart Items:\n${itemDetails}`);
        // Update cart count
        setCartItemsCount(cartItems.length);
      } else {
        window.alert("Cart is empty.");
        setCartItemsCount(0);
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.error || "Failed to fetch cart.";
      window.alert(`Error fetching cart: ${errorMessage}`);
    }
  };

  // --- 3b. View Order History ---
  const handleViewOrderHistory = async () => {
    try {
      // Clicking on this button should show all the placed Order IDs in a toast or window.alert().
      const response = await axios.get(
        `${API_BASE_URL}/orders`,
        getAuthHeaders(),
      );

      const orders = response.data.orders || [];
      const orderIds = orders
        .map((order) => `Order ID: ${order.id}`)
        .join("\n");

      if (orderIds) {
        window.alert(`📦 Order History:\n${orderIds}`);
      } else {
        window.alert("No placed orders found.");
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.error || "Failed to fetch orders.";
      window.alert(`Error fetching orders: ${errorMessage}`);
    }
  };

  // --- Render ---
  return (
    <div className="shopping-portal-items-section">
      <h2 className="section-title">🛍️ Shopping Portal Items</h2>

      {/* Action Buttons at the top */}
      <div className="action-buttons-container">
        <button onClick={handleCheckout} className="button button-checkout">
          Checkout 💳
        </button>
        <button onClick={handleViewCart} className="button button-cart">
          Cart ({cartItemsCount})
        </button>
        <button
          onClick={handleViewOrderHistory}
          className="button button-order-history"
        >
          Order History 📦
        </button>
      </div>

      {/* Message/Toast Display */}
      {message && <p className="message-box error-message">{message}</p>}

      {/* Items List */}
      <div className="items-grid">
        {items.length > 0 ? (
          items.map((item) => (
            <div
              key={item.id}
              onClick={() => handleAddItemToCart(item.id, item.name)}
              className="card item-card"
            >
              <h3 className="item-name">{item.name}</h3>
              <p className="item-detail">ID: {item.id}</p>
              <p className="item-detail">Status: {item.status}</p>
              <p className="item-add-to-cart">Click to Add to Cart</p>
            </div>
          ))
        ) : (
          <p className="info-message">No items available or still loading...</p>
        )}
      </div>
    </div>
  );
}

export default ListItems;
