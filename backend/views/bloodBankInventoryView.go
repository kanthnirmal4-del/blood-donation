package views

// BloodBankInventoryResponse represents the inventory data for a blood bank
type BloodBankInventoryResponse struct {
	BloodBankID string                 `json:"blood_bank_id"`
	Name        string                 `json:"name"`
	Location    map[string]interface{} `json:"location"`
	Inventory   map[string]interface{} `json:"inventory"`
	LastUpdated string                 `json:"last_updated"`
}

// BloodBankInventoryListResponse represents the response for blood bank inventory
type BloodBankInventoryListResponse struct {
	Inventories []BloodBankInventoryResponse `json:"inventories"`
	Count       int                          `json:"count"`
}
