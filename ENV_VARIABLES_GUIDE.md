# Environment Variables Guide

## 📋 Complete List of Environment Variables

Here's everything you need to add to your `.env` file:

### 🔴 REQUIRED Variables

These are **essential** - the app won't work without them:

#### 1. Database Connection
```env
MONGO_URL=your_mongodb_connection_string
```
- **Required**: Yes
- **Example (MongoDB Atlas)**: `mongodb+srv://username:password@cluster.mongodb.net/volunteer_db?retryWrites=true&w=majority`
- **Example (Local)**: `mongodb://localhost:27017/volunteer_db`
- **Purpose**: Connects to MongoDB database

#### 2. JWT Secret (for Admin Authentication)
```env
JWT_SECRET=your-super-secret-jwt-key
```
- **Required**: Yes (for admin login)
- **Example**: `mySecretKey123!@#` (use a strong random string)
- **Purpose**: Signs and verifies JWT tokens for admin authentication
- **Generate secure key**: `openssl rand -base64 32`

### 🟡 OPTIONAL but Recommended

These have defaults but should be configured:

#### 3. Server Port
```env
PORT=3000
```
- **Required**: No (defaults to 3000)
- **Purpose**: Port where backend server runs

#### 4. Base URL
```env
BASE_URL=http://localhost:3000
```
- **Required**: No (defaults to empty string)
- **Purpose**: Used for generating photo URLs
- **Production**: `https://yourdomain.com`

#### 5. Upload Path
```env
UPLOAD_PATH=uploads
```
- **Required**: No (defaults to 'uploads')
- **Purpose**: Directory where volunteer photos are stored

#### 6. Node Environment
```env
NODE_ENV=development
```
- **Required**: No
- **Options**: `development`, `production`, `test`
- **Purpose**: Sets environment mode

### 🟢 EMAIL Configuration (Required for Email Notifications)

Choose **ONE** option:

#### Option A: Gmail (Recommended for Development)
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password
EMAIL_FROM_NAME=Volunteer Management System
```

**Setup Steps:**
1. Enable 2-Step Verification on Gmail
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use the 16-character password (NOT your regular password)

#### Option B: Custom SMTP
```env
EMAIL_SERVICE=custom
SMTP_HOST=smtp.your-provider.com
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=your-email@domain.com
EMAIL_PASSWORD=your-password
EMAIL_FROM_NAME=Volunteer Management System
```

**Common SMTP Settings:**
- **Outlook**: `smtp-mail.outlook.com:587`
- **Yahoo**: `smtp.mail.yahoo.com:587`
- **Gmail**: `smtp.gmail.com:587`

### 📝 Complete .env File Example

```env
# ============================================
# REQUIRED - Database
# ============================================
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/volunteer_db?retryWrites=true&w=majority

# ============================================
# REQUIRED - Authentication
# ============================================
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# ============================================
# OPTIONAL - Server Configuration
# ============================================
PORT=3000
BASE_URL=http://localhost:3000
UPLOAD_PATH=uploads
NODE_ENV=development

# ============================================
# REQUIRED FOR EMAIL - Gmail Setup
# ============================================
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=abcdefghijklmnop
EMAIL_FROM_NAME=Volunteer Management System
```

## 🚀 Quick Setup

1. **Copy the example file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` file** and fill in:
   - ✅ `MONGO_URL` - Your MongoDB connection string
   - ✅ `JWT_SECRET` - A random secret key
   - ✅ `EMAIL_USER` - Your email (for notifications)
   - ✅ `EMAIL_PASSWORD` - Your email password/App Password

3. **For Gmail users:**
   - Enable 2-Step Verification
   - Generate App Password
   - Use App Password (16 characters)

## ⚠️ Important Notes

1. **Never commit `.env` to Git** - It contains sensitive information
2. **MONGO_URL is required** - App won't start without it
3. **Email is optional** - Registration works without it, but emails won't be sent
4. **JWT_SECRET** - Use a strong, random string in production
5. **Gmail App Password** - Must use App Password, not regular password

## 🔍 Testing Your Configuration

### Test Database:
```bash
# Start server - will show connection status
npm run dev
```

### Test Email:
```bash
npm run test-email
```

## 📚 More Information

- **Email Setup**: See `EMAIL_SETUP.md`
- **Database Setup**: See MongoDB Atlas or local MongoDB documentation
- **Security**: Keep all credentials secure and never share `.env` file

