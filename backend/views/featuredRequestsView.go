package views

import "time"

// FeaturedBloodRequest represents a featured blood request for the homepage
type FeaturedBloodRequest struct {
	ID          string    `json:"id"`
	BloodType   string    `json:"blood_type"`
	PatientName string    `json:"patient_name"`
	Urgency     string    `json:"urgency"`
	UnitsNeeded int       `json:"units_needed"`
	Deadline    time.Time `json:"deadline"`
	Hospital    string    `json:"hospital"`
	Location    string    `json:"location"`
	CreatedAt   time.Time `json:"created_at"`
}

// FeaturedRequestsResponse represents the response for featured blood requests
type FeaturedRequestsResponse struct {
	Requests []FeaturedBloodRequest `json:"requests"`
}
