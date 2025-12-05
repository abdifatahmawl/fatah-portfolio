# Quick Setup Guide

## Prerequisites
- Node.js installed
- MongoDB running (local or Atlas)

## Step 1: Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
```

Start backend:
```bash
npm start
# or for development
npm run dev
```

## Step 2: Frontend Setup

```bash
cd frontend
npm install
```

Optional: Create `.env` file for custom API URL:
```
REACT_APP_API_URL=http://localhost:5000
```

Start frontend:
```bash
npm start
```

## Step 3: Test the Application

1. Open browser: `http://localhost:3000`
2. Navigate to Contact section
3. Fill and submit the contact form
4. Check MongoDB Compass or Atlas for saved data

## Testing with Postman

### Test Contact API
- **URL**: `http://localhost:5000/api/contact`
- **Method**: POST
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "subject": "Test Subject",
  "message": "This is a test message"
}
```

### Get All Contacts
- **URL**: `http://localhost:5000/api/contact/all`
- **Method**: GET

### Health Check
- **URL**: `http://localhost:5000/api/health`
- **Method**: GET

## MongoDB Connection

### Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
3. Use: `mongodb://localhost:27017/portfolio`

### MongoDB Atlas
1. Create account at mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Update `.env` with Atlas connection string

## Troubleshooting

- **Backend won't start**: Check if MongoDB is running
- **CORS errors**: Ensure backend CORS is enabled (already configured)
- **API connection failed**: Verify backend is running on port 5000
- **Form validation errors**: Check backend validation rules in `contactRoutes.js`

