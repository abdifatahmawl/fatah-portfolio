# Abdifatah Mawlid Hussein - Portfolio Website

A full-stack portfolio website built with React.js frontend and Node.js/Express backend with MongoDB.

## Features

- **Frontend**: React.js with TailwindCSS
- **Backend**: Node.js/Express API
- **Database**: MongoDB
- **Contact Form**: Fully functional contact form with backend API integration

## Tech Stack

### Frontend
- React.js
- TailwindCSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- Express Validator

## Project Structure

```
fatah-portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Hero.js
│   │   │   ├── About.js
│   │   │   ├── Skills.js
│   │   │   ├── Experience.js
│   │   │   ├── Education.js
│   │   │   ├── Contact.js
│   │   │   └── Footer.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   └── package.json
├── backend/
│   ├── controllers/
│   │   └── contactController.js
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contactRoutes.js
│   ├── server.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
```

4. Start the backend server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Contact Form

- **POST** `/api/contact` - Submit a contact form
  - Body: `{ name, email, subject, message }`
  - Response: `{ success: true, message: "...", data: {...} }`

- **GET** `/api/contact/all` - Get all contact submissions (for admin)

- **GET** `/api/health` - Health check endpoint

## MongoDB Setup

### Using MongoDB Compass (Local)

1. Install MongoDB Community Edition
2. Start MongoDB service
3. Open MongoDB Compass
4. Connect to `mongodb://localhost:27017`
5. Create a database named `portfolio`
6. The Contact model will automatically create a `contacts` collection

### Using MongoDB Atlas (Cloud)

1. Create an account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in `.env` file

## Testing with Postman

### Test Contact Form API

1. **POST Request** to `http://localhost:5000/api/contact`
   - Method: POST
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "subject": "Test Message",
     "message": "This is a test message from Postman"
   }
   ```

2. **GET Request** to `http://localhost:5000/api/contact/all`
   - Method: GET
   - Returns all contact submissions

3. **GET Request** to `http://localhost:5000/api/health`
   - Method: GET
   - Returns server status

## Contact Information

- **Name**: Abdifatah Mawlid Hussein
- **Phone**: +252 63 4791732
- **Email**: abdifatahmawlidhussein01@gmail.com
- **Location**: Borama, Somaliland

## License

ISC

## Author

Abdifatah Mawlid Hussein

