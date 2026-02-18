package handlers

import (
	"encoding/json"
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
)

// GetUserProfile returns the authenticated user's profile information
func GetUserProfile(w http.ResponseWriter, r *http.Request) {
	// Get user ID from request context (would be set by auth middleware)
	// For now, use a placeholder - this should be replaced with actual auth
	userID := "placeholder-user-id"
	
	// Fetch user information
	var user models.Users
	if err := db.DB.Where("id = ?", userID).First(&user).Error; err != nil {
		utils.SendError(w, "User not found", http.StatusNotFound)
		return
	}
	
	// Build response
	response := views.UserProfileResponse{
		UserID:    user.ID,
		Email:     user.Email,
		UserType:  user.UserType,
		CreatedAt: user.CreatedAt.Format("2006-01-02 15:04:05"),
		UpdatedAt: user.UpdatedAt.Format("2006-01-02 15:04:05"),
	}
	
	// If user is a donor, include donor profile information
	if user.UserType == "donor" {
		var donorProfile models.DonorProfile
		if err := db.DB.Where("user_id = ?", userID).First(&donorProfile).Error; err == nil {
			// Parse JSON fields
			var locationData map[string]interface{}
			var availabilityData map[string]interface{}
			var medicalHistoryData map[string]interface{}
			
			if err := json.Unmarshal([]byte(donorProfile.Location), &locationData); err != nil {
				locationData = make(map[string]interface{})
			}
			
			if err := json.Unmarshal([]byte(donorProfile.Availability), &availabilityData); err != nil {
				availabilityData = make(map[string]interface{})
			}
			
			if err := json.Unmarshal([]byte(donorProfile.MedicalHistory), &medicalHistoryData); err != nil {
				medicalHistoryData = make(map[string]interface{})
			}
			
			response.DonorProfile = &views.DonorProfileResponse{
				ID:             donorProfile.ID,
				Name:           donorProfile.Name,
				BloodType:      donorProfile.BloodType,
				Phone:          donorProfile.Phone,
				DateOfBirth:    donorProfile.DateOfBirth.Format("2006-01-02"),
				Location:       locationData,
				Availability:   availabilityData,
				MedicalHistory: medicalHistoryData,
				IsActive:       donorProfile.IsActive,
				CreatedAt:      donorProfile.CreatedAt.Format("2006-01-02 15:04:05"),
			}
		}
	}
	
	utils.SendSuccess(w, response)
}
