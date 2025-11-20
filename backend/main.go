package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/osto/osto-billing/database"
	"github.com/osto/osto-billing/handlers"
)

func main() {
	// Initialize MongoDB
	database.InitDB()

	// Read port from .env or fallback
	port := os.Getenv("PORT")
	if port == "" {
		port = "4000"
	}

	// Router
	r := mux.NewRouter()

	// Test route
	r.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, "🚀 Osto Billing API is running")
	}).Methods("GET")

	// Subscriptions route
	r.HandleFunc("/subscriptions/{userId}", handlers.GetSubscriptions).Methods("GET")
	r.HandleFunc("/invoices/{userId}", handlers.GetInvoices).Methods("GET")

	// Start server
	fmt.Println("🚀 Backend running on http://localhost:" + port)
	log.Fatal(http.ListenAndServe(":"+port, r))
}
