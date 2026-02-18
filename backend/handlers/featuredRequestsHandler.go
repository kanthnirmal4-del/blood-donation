package handlers

import (
	"encoding/json"
	"net/http"
	"time"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
)

// GetFeaturedBloodRequests returns featured blood requests for the homepage
func GetFeaturedBloodRequests(w http.ResponseWriter, r *http.Request) {
	var requests []models.BloodRequests
	
	// Get featured requests: active, high/critical urgency, not expired
	deadlineThreshold := time.Now().AddDate(0, 0, -7) // within last 7 days
	
	err := db.DB.Where("status = ? AND urgency IN (?) AND deadline > ?", 
		"active", []string{"high", "critical"}, deadlineThreshold).
		Order("urgency DESC, created_at DESC").
		Limit(6).
		Find(&requests).Error
	
	if err != nil {
		utils.SendError(w, "Failed to fetch featured requests", http.StatusInternalServerError)
		return
	}
	
	// Convert to response format
	featuredRequests := make([]views.FeaturedBloodRequest, len(requests))
	for i, req := range requests {
		// Parse JSON fields
		var hospitalData map[string]interface{}
		var locationData map[string]interface{}
		
		if err := json.Unmarshal([]byte(req.Hospital), &hospitalData); err == nil {
			hospitalDataBytes, _ := json.Marshal(hospitalData)
			featuredRequests[i].Hospital = string(hospitalDataBytes)
		}
		
		if err := json.Unmarshal([]byte(req.ContactInfo), &locationData); err == nil {
			locationDataBytes, _ := json.Marshal(locationData)
			featuredRequests[i].Location = string(locationDataBytes)
		}
		
		featuredRequests[i].ID = req.ID
		featuredRequests[i].BloodType = req.BloodType
		featuredRequests[i].PatientName = req.PatientName
		featuredRequests[i].Urgency = req.Urgency
		featuredRequests[i].UnitsNeeded = req.UnitsNeeded
		featuredRequests[i].Deadline = req.Deadline
		featuredRequests[i].CreatedAt = req.CreatedAt
	}
	
	response := views.FeaturedRequestsResponse{
		Requests: featuredRequests,
	}
	
	utils.SendSuccess(w, response)
}
