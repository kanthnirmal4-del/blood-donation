package handlers

import (
	"net/http"
	"time"

	"backend/utils"
)

// HealthCheck handles health check requests
func HealthCheck(w http.ResponseWriter, r *http.Request) {
	utils.SendSuccess(w, map[string]interface{}{
		"message":   "Server is running",
		"timestamp": time.Now().Format(time.RFC3339),
	})
}
