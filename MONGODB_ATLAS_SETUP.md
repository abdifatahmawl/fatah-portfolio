# MongoDB Atlas Setup Guide

## Connection Information

**MongoDB Atlas Connection String:**
```
mongodb+srv://bitech699_db_user:UujPmXszYdggDbaM@fatah-portfolio.y6anipf.mongodb.net/portfolio?appName=fatah-portfolio
```

**Database Name:** `portfolio`
**Collection Name:** `contacts`

---

## 1. Connect MongoDB Compass to Atlas

### Step 1: Open MongoDB Compass
- Launch MongoDB Compass application

### Step 2: Add New Connection
- Click "New Connection" or the "+" button
- Paste the connection string:
  ```
  mongodb+srv://bitech699_db_user:UujPmXszYdggDbaM@fatah-portfolio.y6anipf.mongodb.net/portfolio?appName=fatah-portfolio
  ```

### Step 3: Connect
- Click "Connect" button
- You should see the `portfolio` database

### Step 4: View Collections
- Click on `portfolio` database
- Look for `contacts` collection
- Click on `contacts` to view all contact submissions

---

## 2. Postman API Testing

### Base URL
```
http://localhost:5000
```

### Make sure backend is running:
```bash
cd backend
npm start
```

---

## POST - Create Contact

**URL:** `http://localhost:5000/api/contact`

**Method:** `POST`

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Portfolio Inquiry",
  "message": "I would like to know more about your services and experience in software development."
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Thank you for your message! I will get back to you soon.",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Portfolio Inquiry",
    "message": "I would like to know more about your services and experience in software development.",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

---

## GET - Get All Contacts

**URL:** `http://localhost:5000/api/contact/all`

**Method:** `GET`

**Headers:** None required

**Expected Response (200):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Portfolio Inquiry",
      "message": "I would like to know more about your services and experience in software development.",
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

---

## GET - Health Check

**URL:** `http://localhost:5000/api/health`

**Method:** `GET`

**Expected Response (200):**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

---

## Testing Steps

1. **Start Backend Server:**
   ```bash
   cd backend
   npm start
   ```
   You should see: `Connected to MongoDB`

2. **Test Health Check in Postman:**
   - GET `http://localhost:5000/api/health`
   - Should return: `{"status": "OK", "message": "Server is running"}`

3. **Submit Contact Form in Postman:**
   - POST `http://localhost:5000/api/contact`
   - Use the JSON body above
   - Should return success message

4. **View in MongoDB Compass:**
   - Open MongoDB Compass
   - Connect using the connection string
   - Navigate to: `portfolio` → `contacts`
   - You should see your submitted contact data

5. **Get All Contacts in Postman:**
   - GET `http://localhost:5000/api/contact/all`
   - Should return array of all contacts

---

## Validation Rules

- **Name:** Minimum 2 characters
- **Email:** Valid email format
- **Subject:** Minimum 3 characters
- **Message:** Minimum 10 characters

If validation fails, you'll get a 400 response with error details.

---

## Troubleshooting

### Backend won't connect to MongoDB Atlas:
- Check your internet connection
- Verify the connection string is correct in `.env` file
- Make sure your IP is whitelisted in MongoDB Atlas (Network Access)

### Can't see data in MongoDB Compass:
- Make sure you're looking in the `portfolio` database
- Check the `contacts` collection (lowercase, plural)
- Refresh MongoDB Compass after submitting data

### Postman returns connection error:
- Make sure backend server is running
- Check if port 5000 is available
- Verify the URL is correct: `http://localhost:5000/api/contact`

