# Email Configuration Guide

## Quick Setup for Gmail

### Step 1: Enable 2-Step Verification
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Click on **Security**
3. Enable **2-Step Verification** if not already enabled

### Step 2: Generate App Password
1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select **Mail** as the app
3. Select **Other (Custom name)** as device
4. Enter "Volunteer Management System"
5. Click **Generate**
6. Copy the 16-character password (it will look like: `abcd efgh ijkl mnop`)

### Step 3: Add to .env File

Create or update `.env` file in the Backend directory:

```env
# Email Configuration (Gmail)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=abcdefghijklmnop
EMAIL_FROM_NAME=Volunteer Management System
```

**Important:** 
- Use the App Password (16 characters, no spaces)
- Do NOT use your regular Gmail password
- Keep this password secure

## How It Works

1. When a volunteer registers with their email
2. AI model assigns them to a sector based on skills
3. System automatically sends an email notification
4. Email includes:
   - Welcome message
   - Assigned sector
   - Sector description
   - List of their skills
   - Professional HTML design

## Testing

After setup, register a volunteer with an email address. You should receive an email notification about their sector assignment.

## Troubleshooting

**Email not sending?**
- Check `.env` file has all email variables
- Verify App Password is correct (for Gmail)
- Check server console for error messages
- Ensure email address is valid

**Gmail errors?**
- Make sure 2-Step Verification is enabled
- Use App Password, not regular password
- Check that "Less secure app access" is NOT needed (we use App Passwords)

**Email in spam?**
- Check spam/junk folder
- Email provider may filter automated emails

## Alternative Email Providers

### Outlook/Hotmail
```env
EMAIL_SERVICE=custom
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-password
EMAIL_FROM_NAME=Volunteer Management System
```

### Yahoo
```env
EMAIL_SERVICE=custom
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=your-email@yahoo.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM_NAME=Volunteer Management System
```

## Security Notes

- Never commit `.env` file to version control
- Use App Passwords instead of regular passwords
- Keep email credentials secure
- Consider using environment-specific email accounts for production

