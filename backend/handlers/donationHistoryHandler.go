package handlers

import (
	"net/http"
	"strconv"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
)

// GetDonationHistory returns the authenticated user's donation history
func GetDonationHistory(w http.ResponseWriter, r *http.Request) {
	// Get user ID from request context (would be set by auth middleware)
	// For now, use a placeholder - this should be replaced with actual auth
	userID := "placeholder-user-id"
	
	// Get query parameters
	limitStr := r.URL.Query().Get("limit")
	offsetStr := r.URL.Query().Get("offset")
	status := r.URL.Query().Get("status")
	
	// Parse pagination parameters
	limit := 20 // default limit
	if l, err := strconv.Atoi(limitStr); err == nil && l > 0 && l <= 100 {
		limit = l
	}
	
	offset := 0 // default offset
	if o, err := strconv.Atoi(offsetStr); err == nil && o >= 0 {
		offset = o
	}
	
	// Get donor profile ID
	var donorProfile models.DonorProfile
	if err := db.DB.Where("user_id = ?", userID).First(&donorProfile).Error; err != nil {
		utils.SendError(w, "Donor profile not found", http.StatusNotFound)
		return
	}
	
	// Build query
	query := db.DB.Model(&models.Donations{}).Where("donor_id = ?", donorProfile.ID)
	
	// Filter by status if provided
	if status != "" {
		validStatuses := []string{"scheduled", "completed", "cancelled"}
		statusValid := false
		for _, s := range validStatuses {
			if s == status {
				statusValid = true
				break
			}
		}
		if !statusValid {
			utils.SendError(w, "Invalid status", http.StatusBadRequest)
			return
		}
		query = query.Where("status = ?", status)
	}
	
	// Order by donation date (newest first)
	query = query.Order("donation_date DESC")
	
	// Get total count
	var totalCount int64
	query.Count(&totalCount)
	
	// Execute query with pagination
	var donations []models.Donations
	if err := query.Limit(limit).Offset(offset).Find(&donations).Error; err != nil {
		utils.SendError(w, "Failed to fetch donation history", http.StatusInternalServerError)
		return
	}
	
	// Convert to response format
	donationItems := make([]views.DonationHistoryItem, len(donations))
	totalUnits := 0
	
	for i, donation := range donations {
		// Get blood bank name if available
		bloodBankName := "Unknown"
		if donation.BloodBankID != "" {
			var bloodBank models.BloodBanks
			if err := db.DB.Where("id = ?", donation.BloodBankID).First(&bloodBank).Error; err == nil {
				bloodBankName = bloodBank.Name
			}
		}
		
		donationItems[i] = views.DonationHistoryItem{
			ID:            donation.ID,
			DonationDate:  donation.DonationDate,
			BloodType:     donorProfile.BloodType,
			UnitsDonated:  donation.UnitsDonated,
			Status:        donation.Status,
			BloodBankName: bloodBankName,
			Notes:         donation.Notes,
			RequestID:     donation.RequestID,
		}
		
		// Count total units for completed donations
		if donation.Status == "completed" {
			totalUnits += donation.UnitsDonated
		}
	}
	
	// Return donation history
	response := views.DonationHistoryResponse{
		Donations:  donationItems,
		TotalCount: int(totalCount),
		TotalUnits: totalUnits,
	}
	
	utils.SendSuccess(w, response)
}
