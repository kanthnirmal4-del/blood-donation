package handlers

import (
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
	"backend/views"
)

// GetStatistics returns platform statistics for homepage display
func GetStatistics(w http.ResponseWriter, r *http.Request) {
	var stats views.PlatformStatistics

	// Count total donors
	db.DB.Model(&models.DonorProfile{}).Where("is_active = ?", true).Count(&stats.TotalDonors)

	// Count total requests
	db.DB.Model(&models.BloodRequests{}).Count(&stats.TotalRequests)

	// Count active requests
	db.DB.Model(&models.BloodRequests{}).Where("status = ?", "active").Count(&stats.ActiveRequests)

	// Count completed donations
	db.DB.Model(&models.Donations{}).Where("status = ?", "completed").Count(&stats.CompletedDonations)

	// Count total blood banks
	db.DB.Model(&models.BloodBanks{}).Count(&stats.TotalBloodBanks)

	utils.SendSuccess(w, stats)
}
