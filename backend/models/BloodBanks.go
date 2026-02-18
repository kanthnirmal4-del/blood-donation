package models

import (
	"time"
	"gorm.io/gorm"
)

type BloodBanks struct {
	gorm.Model
	ID             string    `gorm:"type:uuid;primaryKey;default:gen_random_uuid()" json:"id"`
	ContactInfo    string    `gorm:"type:jsonb" json:"contact_info"`
	Inventory      string    `gorm:"type:jsonb" json:"inventory"`
	IsVerified     bool      `gorm:"type:boolean;default:false" json:"is_verified"`
	Location       string    `gorm:"type:jsonb" json:"location"`
	Name           string    `gorm:"type:varchar(255);not null" json:"name"`
	OperatingHours string    `gorm:"type:jsonb" json:"operating_hours"`
	Services       string    `gorm:"type:jsonb" json:"services"`
	CreatedAt      time.Time `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt      time.Time `gorm:"autoUpdateTime" json:"updated_at"`
}

func (BloodBanks) TableName() string {
	return "blood_banks"
}
