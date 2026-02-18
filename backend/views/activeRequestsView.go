package views

import "time"

// ActiveBloodRequest represents an active blood request
type ActiveBloodRequest struct {
	ID          string                 `json:"id"`
	PatientName string                 `json:"patient_name"`
	BloodType   string                 `json:"blood_type"`
	UnitsNeeded int                    `json:"units_needed"`
	Urgency     string                 `json:"urgency"`
	Deadline    time.Time              `json:"deadline"`
	Hospital    map[string]interface{} `json:"hospital"`
	ContactInfo map[string]interface{} `json:"contact_info"`
	CreatedAt   time.Time              `json:"created_at"`
	DaysLeft    int                    `json:"days_left"`
}

// ActiveRequestsResponse represents the response for active blood requests
type ActiveRequestsResponse struct {
	Requests []ActiveBloodRequest `json:"requests"`
	Count    int                  `json:"count"`
}
