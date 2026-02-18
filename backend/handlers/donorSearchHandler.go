package handlers

import (
	"encoding/json"
	"net/http"
	"strings"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
)

// SearchDonors handles donor search by blood type and location
func SearchDonors(w http.ResponseWriter, r *http.Request) {
	// Get query parameters
	bloodType := r.URL.Query().Get("blood_type")
	location := r.URL.Query().Get("location")
	
	// Validate blood type if provided
	if bloodType != "" && !utils.IsValidBloodType(bloodType) {
		utils.SendError(w, "Invalid blood type", http.StatusBadRequest)
		return
	}
	
	// Build query
	query := db.DB.Model(&models.DonorProfile{}).Where("is_active = ?", true)
	
	// Filter by blood type if provided
	if bloodType != "" {
		query = query.Where("blood_type = ?", bloodType)
	}
	
	// Filter by location if provided
	if location != "" {
		// Search for location in JSONB field (case-insensitive)
		locationPattern := "%" + strings.ToLower(location) + "%"
		query = query.Where("LOWER(location::text) LIKE ?", locationPattern)
	}
	
	// Execute query
	var donorProfiles []models.DonorProfile
	if err := query.Find(&donorProfiles).Error; err != nil {
		utils.SendError(w, "Failed to search donors", http.StatusInternalServerError)
		return
	}
	
	// Convert to response format
	donors := make([]views.DonorSearchResponse, len(donorProfiles))
	for i, profile := range donorProfiles {
		// Parse JSON fields
		var locationData map[string]interface{}
		var availabilityData map[string]interface{}
		
		if err := json.Unmarshal([]byte(profile.Location), &locationData); err != nil {
			locationData = make(map[string]interface{})
		}
		
		if err := json.Unmarshal([]byte(profile.Availability), &availabilityData); err != nil {
			availabilityData = make(map[string]interface{})
		}
		
		donors[i] = views.DonorSearchResponse{
			ID:           profile.ID,
			Name:         profile.Name,
			BloodType:    profile.BloodType,
			Phone:        profile.Phone,
			Location:     locationData,
			Availability: availabilityData,
			IsActive:     profile.IsActive,
			CreatedAt:    profile.CreatedAt.Format("2006-01-02"),
		}
	}
	
	// Return search results
	results := views.DonorSearchResults{
		Donors: donors,
		Count:  len(donors),
	}
	
	utils.SendSuccess(w, results)
}
