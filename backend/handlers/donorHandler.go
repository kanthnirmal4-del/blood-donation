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

// RegisterDonor handles donor registration
func RegisterDonor(w http.ResponseWriter, r *http.Request) {
	var req views.RegisterDonorRequest
	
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
	
	// Validate email
	if !utils.IsValidEmail(req.Email) {
		utils.SendError(w, "Invalid email format", http.StatusBadRequest)
		return
	}
	
	// Parse date of birth
	dob, err := time.Parse("2006-01-02", req.DateOfBirth)
	if err != nil {
		utils.SendError(w, "Invalid date format (use YYYY-MM-DD)", http.StatusBadRequest)
		return
	}
	
	// Start transaction
	tx := db.DB.Begin()
	if tx.Error != nil {
		utils.SendError(w, "Failed to start transaction", http.StatusInternalServerError)
		return
	}
	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
		}
	}()
	
	// Create user record
	userID := uuid.New().String()
	user := models.Users{
		ID:       userID,
		Email:    req.Email,
		Password: req.Password, // In production, hash this password
		UserType: "donor",
	}
	
	if err := tx.Create(&user).Error; err != nil {
		tx.Rollback()
		utils.SendError(w, "Failed to create user account", http.StatusInternalServerError)
		return
	}
	
	// Create donor profile
	donorID := uuid.New().String()
	
	// Marshal JSON fields
	locationJSON, _ := json.Marshal(req.Location)
	availabilityJSON, _ := json.Marshal(req.Availability)
	medicalHistoryJSON, _ := json.Marshal(req.MedicalHistory)
	
	donorProfile := models.DonorProfile{
		ID:             donorID,
		UserID:         userID,
		Name:           req.Name,
		BloodType:      req.BloodType,
		DateOfBirth:    dob,
		Phone:          req.Phone,
		Location:       string(locationJSON),
		Availability:   string(availabilityJSON),
		MedicalHistory: string(medicalHistoryJSON),
		IsActive:       true,
	}
	
	if err := tx.Create(&donorProfile).Error; err != nil {
		tx.Rollback()
		utils.SendError(w, "Failed to create donor profile", http.StatusInternalServerError)
		return
	}
	
	// Commit transaction
	if err := tx.Commit().Error; err != nil {
		utils.SendError(w, "Failed to complete registration", http.StatusInternalServerError)
		return
	}
	
	// Return success response
	response := views.DonorRegistrationResponse{
		UserID:    userID,
		DonorID:   donorID,
		Email:     req.Email,
		Name:      req.Name,
		BloodType: req.BloodType,
		Message:   "Donor registration successful",
	}
	
	utils.SendSuccess(w, response)
}
