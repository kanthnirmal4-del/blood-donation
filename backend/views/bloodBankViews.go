package views

// BloodBankResponse represents a blood bank in the response
type BloodBankResponse struct {
	ID             string                 `json:"id"`
	Name           string                 `json:"name"`
	Location       map[string]interface{} `json:"location"`
	ContactInfo    map[string]interface{} `json:"contact_info"`
	OperatingHours map[string]interface{} `json:"operating_hours"`
	Services       map[string]interface{} `json:"services"`
	IsVerified     bool                   `json:"is_verified"`
	CreatedAt      string                 `json:"created_at"`
}

// BloodBanksResponse represents the response for blood banks list
type BloodBanksResponse struct {
	BloodBanks []BloodBankResponse `json:"blood_banks"`
	Count      int                 `json:"count"`
}
