package models

import (
	"time"
	"gorm.io/gorm"
)

type DonorProfile struct {
	gorm.Model
	ID             string    `gorm:"type:uuid;primaryKey;default:gen_random_uuid()" json:"id"`
	Availability   string    `gorm:"type:jsonb" json:"availability"`
	BloodType      string    `gorm:"type:varchar(3);not null" json:"blood_type"`
	DateOfBirth    time.Time `gorm:"type:date" json:"date_of_birth"`
	IsActive       bool      `gorm:"type:boolean;default:true" json:"is_active"`
	Location       string    `gorm:"type:jsonb" json:"location"`
	MedicalHistory string    `gorm:"type:jsonb" json:"medical_history"`
	Name           string    `gorm:"type:varchar(255);not null" json:"name"`
	Phone          string    `gorm:"type:varchar(20)" json:"phone"`
	UserID         string    `gorm:"type:uuid;not null" json:"user_id"`
	CreatedAt      time.Time `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt      time.Time `gorm:"autoUpdateTime" json:"updated_at"`
}

func (DonorProfile) TableName() string {
	return "donor_profiles"
}
