package utils

import (
	"regexp"
	"strings"
)

// IsValidEmail checks if email format is valid
func IsValidEmail(email string) bool {
	emailRegex := regexp.MustCompile(`^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$`)
	return emailRegex.MatchString(strings.TrimSpace(email))
}

// IsValidBloodType checks if blood type is valid
func IsValidBloodType(bloodType string) bool {
	validTypes := []string{"A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"}
	for _, t := range validTypes {
		if t == bloodType {
			return true
		}
	}
	return false
}
