package handlers

import (
	"encoding/json"
	"net/http"
	"time"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
	"github.com/google/uuid"
)

// CreateBloodRequest handles creation of new blood requests
func CreateBloodRequest(w http.ResponseWriter, r *http.Request) {
	var req views.CreateBloodRequestRequest
	
	// Parse request body
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		utils.SendError(w, "Invalid request body", http.StatusBadRequest)
		return
	}
	
	// Validate blood type
	if !utils.IsValidBloodType(req.BloodType) {
		utils.SendError(w, "Invalid blood type", http.StatusBadRequest)
		return
	}
	
	// Validate urgency
	validUrgencies := []string{"low", "medium", "high", "critical"}
	urgencyValid := false
	for _, u := range validUrgencies {
		if u == req.Urgency {
			urgencyValid = true
			break
		}
	}
	if !urgencyValid {
		utils.SendError(w, "Invalid urgency level", http.StatusBadRequest)
		return
	}
	
	// Parse deadline
	deadline, err := time.Parse("2006-01-02T15:04:05Z", req.Deadline)
	if err != nil {
		utils.SendError(w, "Invalid deadline format (use ISO 8601)", http.StatusBadRequest)
		return
	}
	
	// Ensure deadline is in the future
	if deadline.Before(time.Now()) {
		utils.SendError(w, "Deadline must be in the future", http.StatusBadRequest)
		return
	}
	
	// Marshal JSON fields
	hospitalJSON, err := json.Marshal(req.Hospital)
	if err != nil {
		utils.SendError(w, "Invalid hospital data", http.StatusBadRequest)
		return
	}
	
	contactInfoJSON, err := json.Marshal(req.ContactInfo)
	if err != nil {
		utils.SendError(w, "Invalid contact info", http.StatusBadRequest)
		return
	}
	
	// Get user ID from request context (would be set by auth middleware)
	// For now, use a placeholder - this should be replaced with actual auth
	requesterID := "placeholder-user-id"
	
	// Create blood request
	bloodRequest := models.BloodRequests{
		ID:          uuid.New().String(),
		RequesterID: requesterID,
		PatientName: req.PatientName,
		BloodType:   req.BloodType,
		UnitsNeeded: req.UnitsNeeded,
		Urgency:     req.Urgency,
		Deadline:    deadline,
		Hospital:    string(hospitalJSON),
		ContactInfo: string(contactInfoJSON),
		Status:      "active",
	}
	
	if err := db.DB.Create(&bloodRequest).Error; err != nil {
		utils.SendError(w, "Failed to create blood request", http.StatusInternalServerError)
		return
	}
	
	// Return success response
	response := views.BloodRequestResponse{
		ID:          bloodRequest.ID,
		PatientName: bloodRequest.PatientName,
		BloodType:   bloodRequest.BloodType,
		UnitsNeeded: bloodRequest.UnitsNeeded,
		Urgency:     bloodRequest.Urgency,
		Deadline:    bloodRequest.Deadline.Format(time.RFC3339),
		Status:      bloodRequest.Status,
		CreatedAt:   bloodRequest.CreatedAt.Format(time.RFC3339),
		Message:     "Blood request created successfully",
	}
	
	utils.SendSuccess(w, response)
}
