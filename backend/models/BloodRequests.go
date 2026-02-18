package models

import (
	"time"
	"gorm.io/gorm"
)

type BloodRequests struct {
	gorm.Model
	ID          string    `gorm:"type:uuid;primaryKey;default:gen_random_uuid()" json:"id"`
	BloodType   string    `gorm:"type:varchar(3);not null" json:"blood_type"`
	ContactInfo string    `gorm:"type:jsonb" json:"contact_info"`
	Deadline    time.Time `gorm:"type:timestamp" json:"deadline"`
	Hospital    string    `gorm:"type:jsonb" json:"hospital"`
	PatientName string    `gorm:"type:varchar(255);not null" json:"patient_name"`
	RequesterID string    `gorm:"type:uuid;not null" json:"requester_id"`
	Status      string    `gorm:"type:varchar(20);not null" json:"status"`
	UnitsNeeded int       `gorm:"type:integer;not null" json:"units_needed"`
	Urgency     string    `gorm:"type:varchar(20);not null" json:"urgency"`
	CreatedAt   time.Time `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt   time.Time `gorm:"autoUpdateTime" json:"updated_at"`
}

func (BloodRequests) TableName() string {
	return "blood_requests"
}
