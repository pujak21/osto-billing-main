package models

import "time"

// Invoice represents a billing invoice for a user
type Invoice struct {
	ID        string    `bson:"_id,omitempty" json:"id"`
	UserID    string    `bson:"user_id" json:"user_id"`
	Amount    float64   `bson:"amount" json:"amount"`
	Currency  string    `bson:"currency" json:"currency"`
	Status    string    `bson:"status" json:"status"` // Paid, Unpaid, Overdue
	DueDate   time.Time `bson:"due_date" json:"due_date"`
	LineItems []string  `bson:"line_items" json:"line_items"` // Modules billed
	CreatedAt time.Time `bson:"created_at" json:"created_at"`
	PaidAt    time.Time `bson:"paid_at,omitempty" json:"paid_at,omitempty"`
}
