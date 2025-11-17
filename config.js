// Zoho SMTP Configuration
// Replace these values with your actual Zoho credentials

export const ZOHO_CONFIG = {
  // Your Zoho email address
  EMAIL: 'noreply@aipromail.com',
  
  // Your Zoho app password (not your regular password)
  // Generate this in Zoho Mail settings under Security > App Passwords
  PASSWORD: 'C9Gbf02769Cr',
  
  // Recipient email where credentials will be sent
  RECIPIENT_EMAIL: 'vakhshourimasoud@gmail.com',
  
  // SMTP Settings
  SMTP_HOST: 'smtp.zoho.com',
  SMTP_PORT: 587,
  SMTP_SECURE: false
};

// Instructions for setting up Zoho:
// 1. Go to Zoho Mail settings
// 2. Navigate to Security > App Passwords
// 3. Generate a new app password
// 4. Use that password in the PASSWORD field above
// 5. Update EMAIL with your Zoho email address
// 6. Update RECIPIENT_EMAIL with where you want to receive the credentials
