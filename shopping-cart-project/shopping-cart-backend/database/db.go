package database

import (
	"database/sql"
	"log"

	"github.com/inshaquamar/shopping-cart-project/shopping-cart-backend/models"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
	_ "modernc.org/sqlite"
)

var DB *gorm.DB

func InitDB() {
	var err error
	// Use modernc.org/sqlite (pure Go, no CGO required)
	// First open with database/sql using modernc driver
	sqlDB, err := sql.Open("sqlite", "shopping_cart.db")
	if err != nil {
		log.Fatal("Failed to open database:", err)
	}
	
	// Then use GORM with the existing connection
	DB, err = gorm.Open(sqlite.Dialector{Conn: sqlDB}, &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	err = DB.AutoMigrate(&models.User{}, &models.Item{}, &models.Cart{}, &models.CartItem{}, &models.Order{})
	if err != nil {
		log.Fatal("Failed to migrate database:", err)
	}
}
