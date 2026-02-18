package views

// ContactFormRequest represents the contact form submission request
type ContactFormRequest struct {
	Name    string `json:"name" binding:"required"`
	Email   string `json:"email" binding:"required,email"`
	Subject string `json:"subject"`
	Message string `json:"message" binding:"required,min=10"`
}

// ContactFormResponse represents the response after submitting contact form
type ContactFormResponse struct {
	ID        string `json:"id"`
	Name      string `json:"name"`
	Email     string `json:"email"`
	Subject   string `json:"subject"`
	Message   string `json:"message"`
	Status    string `json:"status"`
	MessageID string `json:"message_id"`
}
