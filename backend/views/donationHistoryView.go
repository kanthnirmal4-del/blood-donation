package views

import "time"

// DonationHistoryItem represents a single donation in the history
type DonationHistoryItem struct {
	ID            string    `json:"id"`
	DonationDate  time.Time `json:"donation_date"`
	BloodType     string    `json:"blood_type"`
	UnitsDonated  int       `json:"units_donated"`
	Status        string    `json:"status"`
	BloodBankName string    `json:"blood_bank_name"`
	Notes         string    `json:"notes"`
	RequestID     string    `json:"request_id,omitempty"`
}

// DonationHistoryResponse represents the donation history response
type DonationHistoryResponse struct {
	Donations   []DonationHistoryItem `json:"donations"`
	TotalCount  int                   `json:"total_count"`
	TotalUnits  int                   `json:"total_units"`
}
