package views

// CreateBloodRequestRequest represents the request body for creating a blood request
type CreateBloodRequestRequest struct {
	PatientName  string                 `json:"patient_name" binding:"required"`
	BloodType    string                 `json:"blood_type" binding:"required"`
	UnitsNeeded  int                    `json:"units_needed" binding:"required,min=1"`
	Urgency      string                 `json:"urgency" binding:"required"`
	Deadline     string                 `json:"deadline" binding:"required"`
	Hospital     map[string]interface{} `json:"hospital" binding:"required"`
	ContactInfo  map[string]interface{} `json:"contact_info" binding:"required"`
}

// BloodRequestResponse represents the response after creating a blood request
type BloodRequestResponse struct {
	ID          string    `json:"id"`
	PatientName string    `json:"patient_name"`
	BloodType   string    `json:"blood_type"`
	UnitsNeeded int       `json:"units_needed"`
	Urgency     string    `json:"urgency"`
	Deadline    string    `json:"deadline"`
	Status      string    `json:"status"`
	CreatedAt   string    `json:"created_at"`
	Message     string    `json:"message"`
}