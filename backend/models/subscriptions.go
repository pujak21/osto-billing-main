package models

import "time"

// Subscription represents one module subscription for a user
type Subscription struct {
	ID          string    `bson:"_id,omitempty" json:"id"`
	UserID      string    `bson:"user_id" json:"user_id"`
	Module      string    `bson:"module" json:"module"`
	Status      string    `bson:"status" json:"status"`
	Plan        string    `bson:"plan" json:"plan"`
	NextBilling time.Time `bson:"next_billing" json:"next_billing"`
}
