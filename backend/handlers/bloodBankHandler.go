package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
)

// GetBloodBanks returns the list of blood banks
func GetBloodBanks(w http.ResponseWriter, r *http.Request) {
	// Get query parameters
	location := r.URL.Query().Get("location")
	verifiedOnly := r.URL.Query().Get("verified")
	limitStr := r.URL.Query().Get("limit")
	offsetStr := r.URL.Query().Get("offset")
	
	// Parse pagination parameters
	limit := 50 // default limit
	if l, err := strconv.Atoi(limitStr); err == nil && l > 0 && l <= 100 {
		limit = l
	}
	
	offset := 0 // default offset
	if o, err := strconv.Atoi(offsetStr); err == nil && o >= 0 {
		offset = o
	}
	
	// Build query
	query := db.DB.Model(&models.BloodBanks{})
	
	// Filter by location if provided
	if location != "" {
		// Search for location in JSONB field (case-insensitive)
		locationPattern := "%" + location + "%"
		query = query.Where("location::text ILIKE ?", locationPattern)
	}
	
	// Filter by verification status if requested
	if verifiedOnly == "true" {
		query = query.Where("is_verified = ?", true)
	}
	
	// Apply pagination
	var total int64
	query.Count(&total)
	
	var bloodBanks []models.BloodBanks
	if err := query.Limit(limit).Offset(offset).Find(&bloodBanks).Error; err != nil {
		utils.SendError(w, "Failed to fetch blood banks", http.StatusInternalServerError)
		return
	}
	
	// Convert to response format
	responseBanks := make([]views.BloodBankResponse, len(bloodBanks))
	for i, bank := range bloodBanks {
		// Parse JSON fields
		var locationData map[string]interface{}
		var contactInfoData map[string]interface{}
		var operatingHoursData map[string]interface{}
		var servicesData map[string]interface{}
		
		if err := json.Unmarshal([]byte(bank.Location), &locationData); err != nil {
			locationData = make(map[string]interface{})
		}
		
		if err := json.Unmarshal([]byte(bank.ContactInfo), &contactInfoData); err != nil {
			contactInfoData = make(map[string]interface{})
		}
		
		if err := json.Unmarshal([]byte(bank.OperatingHours), &operatingHoursData); err != nil {
			operatingHoursData = make(map[string]interface{})
		}
		
		if err := json.Unmarshal([]byte(bank.Services), &servicesData); err != nil {
			servicesData = make(map[string]interface{})
		}
		
		responseBanks[i] = views.BloodBankResponse{
			ID:             bank.ID,
			Name:           bank.Name,
			Location:       locationData,
			ContactInfo:    contactInfoData,
			OperatingHours: operatingHoursData,
			Services:       servicesData,
			IsVerified:     bank.IsVerified,
			CreatedAt:      bank.CreatedAt.Format("2006-01-02"),
		}
	}
	
	// Return blood banks list
	response := views.BloodBanksResponse{
		BloodBanks: responseBanks,
		Count:      len(responseBanks),
	}
	
	utils.SendSuccess(w, response)
}
