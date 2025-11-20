package handlers

import (
	"context"
	"encoding/json"
	"net/http"
	"time"

	"github.com/gorilla/mux"
	"github.com/osto/osto-billing/database"
	"github.com/osto/osto-billing/models"
	"go.mongodb.org/mongo-driver/bson"
)

// GetSubscriptions returns all subscriptions for a given user
func GetSubscriptions(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	userId := vars["userId"]

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	// Access subscriptions collection
	coll := database.DB.Collection("subscriptions")

	cursor, err := coll.Find(ctx, bson.M{"user_id": userId})
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer cursor.Close(ctx)

	var subs []models.Subscription
	if err = cursor.All(ctx, &subs); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	// Send JSON response
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(subs)
}
