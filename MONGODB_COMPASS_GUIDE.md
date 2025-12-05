# MongoDB Compass - Finding Your Contact Data

## Database and Collection Names

- **Database Name**: `portfolio`
- **Collection Name**: `contacts` (automatically created by Mongoose)

## Steps to View Data in MongoDB Compass

### 1. Connect to MongoDB
- Open MongoDB Compass
- Connect to: `mongodb://localhost:27017`
- Or if using default connection, just click "Connect"

### 2. Find Your Database
- Look for database named: **`portfolio`**
- If you don't see it, the database will be created when you submit your first contact form

### 3. Find Your Collection
- Inside the `portfolio` database, look for collection: **`contacts`**
- Mongoose automatically pluralizes the model name "Contact" → "contacts" and lowercases it

### 4. View Documents
- Click on the `contacts` collection
- You should see all submitted contact forms

## Troubleshooting

### If you don't see the `portfolio` database:
1. Make sure your backend server is running
2. Submit a contact form (via website or Postman)
3. Refresh MongoDB Compass (click the refresh button)

### If you don't see the `contacts` collection:
1. The collection is created automatically when the first document is saved
2. Make sure you've submitted at least one contact form
3. Check your backend terminal for any errors

### If you see a different collection name:
- Check if you're looking in the correct database
- The collection should be exactly: `contacts` (lowercase, plural)

## Test with Postman First

Before checking MongoDB Compass, test with Postman:

**POST** `http://localhost:5000/api/contact`
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "subject": "Test Subject",
  "message": "This is a test message to verify MongoDB connection"
}
```

Then check MongoDB Compass - you should see the data in:
- Database: `portfolio`
- Collection: `contacts`

