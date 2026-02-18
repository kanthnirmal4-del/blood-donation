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

// GetActiveBloodRequests returns all active blood requests
func GetActiveBloodRequests(w http.ResponseWriter, r *http.Request) {
	var requests []models.BloodRequests
	
	// Get query parameters for filtering
	bloodType := r.URL.Query().Get("blood_type")
	urgency := r.URL.Query().Get("urgency")
	
	// Build query
	query := db.DB.Model(&models.BloodRequests{}).Where("status = ?", "active")
	
	// Apply filters if provided
	if bloodType != "" {
		if !utils.IsValidBloodType(bloodType) {
			utils.SendError(w, "Invalid blood type", http.StatusBadRequest)
			return
		}
		query = query.Where("blood_type = ?", bloodType)
	}
	
	if urgency != "" {
		validUrgencies := []string{"low", "medium", "high", "critical"}
		urgencyValid := false
		for _, u := range validUrgencies {
			if u == urgency {
				urgencyValid = true
				break
			}
		}
		if !urgencyValid {
			utils.SendError(w, "Invalid urgency level", http.StatusBadRequest)
			return
		}
		query = query.Where("urgency = ?", urgency)
	}
	
	// Order by urgency and deadline
	query = query.Order("urgency DESC, deadline ASC")
	
	// Execute query
	if err := query.Find(&requests).Error; err != nil {
		utils.SendError(w, "Failed to fetch active requests", http.StatusInternalServerError)
		return
	}
	
	// Convert to response format
	activeRequests := make([]views.ActiveBloodRequest, len(requests))
	now := time.Now()
	
	for i, req := range requests {
		// Parse JSON fields
		var hospitalData map[string]interface{}
		var contactInfoData map[string]interface{}
		
		if err := json.Unmarshal([]byte(req.Hospital), &hospitalData); err != nil {
			hospitalData = make(map[string]interface{})
		}
		
		if err := json.Unmarshal([]byte(req.ContactInfo), &contactInfoData); err != nil {
			contactInfoData = make(map[string]interface{})
		}
		
		// Calculate days left
		daysLeft := int(req.Deadline.Sub(now).Hours() / 24)
		if daysLeft < 0 {
			daysLeft = 0
		}
		
		activeRequests[i] = views.ActiveBloodRequest{
			ID:          req.ID,
			PatientName: req.PatientName,
			BloodType:   req.BloodType,
			UnitsNeeded: req.UnitsNeeded,
			Urgency:     req.Urgency,
			Deadline:    req.Deadline,
			Hospital:    hospitalData,
			ContactInfo: contactInfoData,
			CreatedAt:   req.CreatedAt,
			DaysLeft:    daysLeft,
		}
	}
	
	// Return active requests
	response := views.ActiveRequestsResponse{
		Requests: activeRequests,
		Count:    len(activeRequests),
	}
	
	utils.SendSuccess(w, response)
}
