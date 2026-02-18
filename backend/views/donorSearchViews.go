package views

// DonorSearchResponse represents a donor in search results
type DonorSearchResponse struct {
	ID           string                 `json:"id"`
	Name         string                 `json:"name"`
	BloodType    string                 `json:"blood_type"`
	Phone        string                 `json:"phone"`
	Location     map[string]interface{} `json:"location"`
	Availability map[string]interface{} `json:"availability"`
	IsActive     bool                   `json:"is_active"`
	CreatedAt    string                 `json:"created_at"`
}

// DonorSearchResults represents the search results response
type DonorSearchResults struct {
	Donors []DonorSearchResponse `json:"donors"`
	Count  int                   `json:"count"`
}
