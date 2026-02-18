package models

import (
	"time"
	"gorm.io/gorm"
)

type Donations struct {
	gorm.Model
	ID            string    `gorm:"type:uuid;primaryKey;default:gen_random_uuid()" json:"id"`
	BloodBankID   string    `gorm:"type:uuid" json:"blood_bank_id"`
	DonationDate  time.Time `gorm:"type:timestamp" json:"donation_date"`
	DonorID       string    `gorm:"type:uuid;not null" json:"donor_id"`
	Notes         string    `gorm:"type:text" json:"notes"`
	RequestID     string    `gorm:"type:uuid" json:"request_id"`
	Status        string    `gorm:"type:varchar(20);not null" json:"status"`
	UnitsDonated  int       `gorm:"type:integer" json:"units_donated"`
	CreatedAt     time.Time `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt     time.Time `gorm:"autoUpdateTime" json:"updated_at"`
}

func (Donations) TableName() string {
	return "donations"
}
