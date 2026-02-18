package middleware

import "net/http"

// Chain applies multiple middleware functions in order
func Chain(handler http.Handler) http.Handler {
	return ErrorHandlerMiddleware(
		CORSMiddleware(
			LoggingMiddleware(handler),
		),
	)
}
