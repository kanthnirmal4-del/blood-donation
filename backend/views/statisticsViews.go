package views

// PlatformStatistics represents platform statistics for homepage display
type PlatformStatistics struct {
	TotalDonors        int64 `json:"total_donors"`
	TotalRequests      int64 `json:"total_requests"`
	ActiveRequests     int64 `json:"active_requests"`
	CompletedDonations int64 `json:"completed_donations"`
	TotalBloodBanks    int64 `json:"total_blood_banks"`
}
