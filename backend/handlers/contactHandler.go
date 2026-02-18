package handlers

import (
	"encoding/json"
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
	"github.com/google/uuid"
)

// SubmitContactForm handles contact form submission
func SubmitContactForm(w http.ResponseWriter, r *http.Request) {
	var req views.ContactFormRequest
	
	// Parse request body
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		utils.SendError(w, "Invalid request body", http.StatusBadRequest)
		return
	}
	
	// Validate email format
	if !utils.IsValidEmail(req.Email) {
		utils.SendError(w, "Invalid email format", http.StatusBadRequest)
		return
	}
	
	// Validate message length
	if len(req.Message) < 10 {
		utils.SendError(w, "Message must be at least 10 characters long", http.StatusBadRequest)
		return
	}
	
	// Create contact submission
	submission := models.ContactSubmission{
		ID:      uuid.New().String(),
		Name:    req.Name,
		Email:   req.Email,
		Subject: req.Subject,
		Message: req.Message,
		Status:  "new",
	}
	
	if err := db.DB.Create(&submission).Error; err != nil {
		utils.SendError(w, "Failed to submit contact form", http.StatusInternalServerError)
		return
	}
	
	// Return success response
	response := views.ContactFormResponse{
		ID:        submission.ID,
		Name:      submission.Name,
		Email:     submission.Email,
		Subject:   submission.Subject,
		Message:   submission.Message,
		Status:    submission.Status,
		MessageID: submission.ID,
	}
	
	utils.SendSuccess(w, response)
}
