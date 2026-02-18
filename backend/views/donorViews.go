package views

// RegisterDonorRequest represents the request body for donor registration
type RegisterDonorRequest struct {
	Email          string                 `json:"email" binding:"required,email"`
	Password       string                 `json:"password" binding:"required,min=6"`
	Name           string                 `json:"name" binding:"required"`
	BloodType      string                 `json:"blood_type" binding:"required"`
	DateOfBirth    string                 `json:"date_of_birth" binding:"required"`
	Phone          string                 `json:"phone"`
	Location       map[string]interface{} `json:"location"`
	Availability   map[string]interface{} `json:"availability"`
	MedicalHistory map[string]interface{} `json:"medical_history"`
}

// DonorRegistrationResponse represents the response after successful donor registration
type DonorRegistrationResponse struct {
	UserID      string `json:"user_id"`
	DonorID     string `json:"donor_id"`
	Email       string `json:"email"`
	Name        string `json:"name"`
	BloodType   string `json:"blood_type"`
	Message     string `json:"message"`
}
