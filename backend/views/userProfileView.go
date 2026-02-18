package views

// UserProfileResponse represents the user profile information response
type UserProfileResponse struct {
	UserID       string                 `json:"user_id"`
	Email        string                 `json:"email"`
	UserType     string                 `json:"user_type"`
	DonorProfile *DonorProfileResponse  `json:"donor_profile,omitempty"`
	CreatedAt    string                 `json:"created_at"`
	UpdatedAt    string                 `json:"updated_at"`
}

// DonorProfileResponse represents donor profile information
type DonorProfileResponse struct {
	ID             string                 `json:"id"`
	Name           string                 `json:"name"`
	BloodType      string                 `json:"blood_type"`
	Phone          string                 `json:"phone"`
	DateOfBirth    string                 `json:"date_of_birth"`
	Location       map[string]interface{} `json:"location"`
	Availability   map[string]interface{} `json:"availability"`
	MedicalHistory map[string]interface{} `json:"medical_history"`
	IsActive       bool                   `json:"is_active"`
	CreatedAt      string                 `json:"created_at"`
}
