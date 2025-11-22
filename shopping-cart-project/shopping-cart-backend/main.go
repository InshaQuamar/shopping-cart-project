package main

import (
	"log"
	"time" // Needed for the MaxAge setting in CORS config

	"github.com/gin-contrib/cors" // <--- CORS PACKAGE IMPORTED
	"github.com/gin-gonic/gin"

	"github.com/inshaquamar/shopping-cart-project/shopping-cart-backend/database"
	"github.com/inshaquamar/shopping-cart-project/shopping-cart-backend/handlers"
	"github.com/inshaquamar/shopping-cart-project/shopping-cart-backend/middleware"
)

func main() {
	database.InitDB()
	r := gin.Default()

	// -------------------------------------------------------------
	// --- CORS MIDDLEWARE INTEGRATION ---
	// -------------------------------------------------------------
	r.Use(cors.New(cors.Config{
		// Set the specific origin of your React frontend (http://localhost:5173)
		AllowOrigins: []string{"http://localhost:5173"},

		// Allow necessary methods
		AllowMethods: []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},

		// Allow headers, including Content-Type and Authorization (for your token)
		AllowHeaders: []string{"Origin", "Content-Type", "Accept", "Authorization"},

		// Allow credentials (like cookies, though not strictly used here)
		AllowCredentials: true,

		// MaxAge defines how long the results of a preflight request can be cached
		MaxAge: 12 * time.Hour,
	}))
	// -------------------------------------------------------------

	// --- Public Routes (No Auth required) ---
	r.POST("/users", handlers.CreateUser)
	r.GET("/users", handlers.ListUsers) // List all users
	r.POST("/users/login", handlers.Login)
	r.GET("/items", handlers.ListItems) // Public endpoint for listing items

	// --- Protected Routes Group (Requires Auth Token) ---
	protected := r.Group("/")
	protected.Use(middleware.AuthRequired())
	{
		// Item Creation (Admin/Store Owner action)
		protected.POST("/items", handlers.CreateItem)

		// Cart Endpoints
		protected.POST("/carts", handlers.CreateOrUpdateCart) // Handles adding items
		protected.GET("/carts", handlers.ListCarts)           // Lists items in the user's cart

		// Order Endpoints (FINAL BACKEND STEP)
		protected.POST("/orders", handlers.CreateOrder) // Checkout
		protected.GET("/orders", handlers.ListOrders)   // Order History
	}

	log.Fatal(r.Run(":8080"))
}
