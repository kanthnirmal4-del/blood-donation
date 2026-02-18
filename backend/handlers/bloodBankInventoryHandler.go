package handlers

import (
	"encoding/json"
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
)

// GetBloodBankInventory returns blood bank inventory information
func GetBloodBankInventory(w http.ResponseWriter, r *http.Request) {
	// Get query parameters
	bloodBankID := r.URL.Query().Get("blood_bank_id")
	location := r.URL.Query().Get("location")
	verifiedOnly := r.URL.Query().Get("verified")
	
	// Build query
	query := db.DB.Model(&models.BloodBanks{})
	
	// Filter by specific blood bank if ID provided
	if bloodBankID != "" {
		query = query.Where("id = ?", bloodBankID)
	}
	
	// Filter by location if provided
	if location != "" {
		locationPattern := "%" + location + "%"
		query = query.Where("location::text ILIKE ?", locationPattern)
	}
	
	// Filter by verification status if requested
	if verifiedOnly == "true" {
		query = query.Where("is_verified = ?", true)
	}
	
	// Execute query
	var bloodBanks []models.BloodBanks
	if err := query.Find(&bloodBanks).Error; err != nil {
		utils.SendError(w, "Failed to fetch blood bank inventory", http.StatusInternalServerError)
		return
	}
	
	// Convert to response format
	inventories := make([]views.BloodBankInventoryResponse, len(bloodBanks))
	for i, bank := range bloodBanks {
		// Parse JSON fields
		var locationData map[string]interface{}
		var inventoryData map[string]interface{}
		
		if err := json.Unmarshal([]byte(bank.Location), &locationData); err != nil {
			locationData = make(map[string]interface{})
		}
		
		if err := json.Unmarshal([]byte(bank.Inventory), &inventoryData); err != nil {
			inventoryData = make(map[string]interface{})
		}
		
		inventories[i] = views.BloodBankInventoryResponse{
			BloodBankID: bank.ID,
			Name:        bank.Name,
			Location:    locationData,
			Inventory:   inventoryData,
			LastUpdated: bank.UpdatedAt.Format("2006-01-02 15:04:05"),
		}
	}
	
	// Return inventory data
	response := views.BloodBankInventoryListResponse{
		Inventories: inventories,
		Count:       len(inventories),
	}
	
	utils.SendSuccess(w, response)
}