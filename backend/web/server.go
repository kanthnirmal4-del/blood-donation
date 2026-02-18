package web

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"path/filepath"
	"syscall"
	"time"

	"backend/db"
	"backend/handlers"
	"backend/middleware"
)

// StartServer initializes and starts the HTTP server
func StartServer() {
	// Initialize database
	db.InitDB()

	// Create server
	server := createServer()

	// Start server with graceful shutdown
	runServer(server)
}

// createServer creates and configures the HTTP server
func createServer() *http.Server {
	mux := http.NewServeMux()

	// API routes
	mux.HandleFunc("/api/health", handlers.HealthCheck)

	// Register all generated API routes
	handlers.RegisterRoutes(mux)

	// SSR handler (serves dist/ and fallback to index.html)
	mux.HandleFunc("/", spaHandler)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	return &http.Server{
		Addr:         ":" + port,
		Handler:      middleware.Chain(mux),
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}
}

// spaHandler serves static files from dist/ directory and falls back to index.html
func spaHandler(w http.ResponseWriter, r *http.Request) {
	// API routes should not be handled here
	if r.URL.Path == "/api/health" || len(r.URL.Path) > 4 && r.URL.Path[:4] == "/api" {
		http.NotFound(w, r)
		return
	}

	// Try to serve static file from dist/
	distPath := "./dist"
	filePath := filepath.Join(distPath, r.URL.Path)

	// Check if file exists
	if info, err := os.Stat(filePath); err == nil && !info.IsDir() {
		http.ServeFile(w, r, filePath)
		return
	}

	// Fallback to index.html for SPA client-side routing
	http.ServeFile(w, r, filepath.Join(distPath, "index.html"))
}

// runServer starts the server with graceful shutdown
func runServer(server *http.Server) {
	// Channel to listen for interrupt signals
	stop := make(chan os.Signal, 1)
	signal.Notify(stop, os.Interrupt, syscall.SIGTERM)

	// Start server in a goroutine
	go func() {
		log.Printf("Starting server on %s", server.Addr)
		if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatal("Failed to start server:", err)
		}
	}()

	// Wait for interrupt signal
	<-stop
	log.Println("Shutting down server...")

	// Give outstanding requests 30 seconds to complete
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	if err := server.Shutdown(ctx); err != nil {
		log.Fatal("Server forced to shutdown:", err)
	}

	log.Println("Server stopped")
}
