package handlers

import "net/http"

// RegisterRoutes registers all generated API routes
func RegisterRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/statistics", GetStatistics)
	mux.HandleFunc("GET /api/requests/featured", GetFeaturedBloodRequests)
	mux.HandleFunc("POST /api/requests/create", CreateBloodRequest)
	mux.HandleFunc("GET /api/requests/active", GetActiveBloodRequests)
	mux.HandleFunc("GET /api/blood-banks/inventory", GetBloodBankInventory)
	mux.HandleFunc("GET /api/users/profile", GetUserProfile)
	mux.HandleFunc("GET /api/donations/history", GetDonationHistory)
}
