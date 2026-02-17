# Weather Application - MERN Stack

A modern, responsive weather application built with the MERN stack (MongoDB, Express, React, Node.js) that fetches and displays weather data using the OpenWeatherMap API.

## 🌟 Features

- **Real-time Weather Data**: Get current weather information for any city
- **5-Day Forecast**: View upcoming weather predictions
- **Geolocation Support**: Automatically detect and display weather for your current location
- **User Authentication**: Register and login to access personalized features
- **Favorite Locations**: Save and quickly access your frequently checked locations
- **Search History**: Track your recent weather searches (for logged-in users)
- **Responsive Design**: Beautiful glassmorphism UI that works on all devices
- **Modern UI/UX**: Gradient backgrounds, smooth animations, and intuitive interface

## 🚀 Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web application framework
- **MongoDB** - Database for storing user data
- **Mongoose** - MongoDB object modeling
- **Axios** - HTTP client for API calls
- **JSON Web Tokens** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **Axios** - API communication
- **React Icons** - Icon library

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **MongoDB** (local or MongoDB Atlas account)
- **OpenWeatherMap API Key** (free at [openweathermap.org](https://openweathermap.org/api))

## 🔧 Installation & Setup

### 1. Clone or Download the Project

```bash
cd weather_app
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit the .env file and add your credentials:
# - MONGODB_URI: Your MongoDB connection string
# - OPENWEATHER_API_KEY: Your OpenWeatherMap API key
# - JWT_SECRET: A random secret key for JWT tokens
```

**Backend Environment Variables** (`.env` file):
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/weather_app
OPENWEATHER_API_KEY=your_api_key_here
JWT_SECRET=your_jwt_secret_key_here
FRONTEND_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# The frontend .env is already configured for local development
```

## ▶️ Running the Application

### Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows (if using MongoDB Community Server)
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### Start Backend Server

```bash
cd backend
npm start
```

The backend API will run on `http://localhost:5000`

### Start Frontend Application

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🔑 Getting an OpenWeatherMap API Key

1. Visit [OpenWeatherMap API](https://openweathermap.org/api)
2. Click "Sign Up" and create a free account
3. After logging in, go to "API keys" section
4. Copy your API key
5. Add it to the backend `.env` file

**Free tier includes:**
- Current weather data
- 5-day forecast
- 60 calls/minute
- 1,000,000 calls/month

## 📱 Usage

1. **Search Weather**: Enter a city name in the search bar and press Enter or click Search
2. **Use Geolocation**: Click the location icon to get weather for your current position
3. **Login/Register**: Click Login to create an account or sign in
4. **Add Favorites**: Click the heart icon on weather info to save locations (requires login)
5. **Quick Access**: Click on any favorite location to quickly view its weather

## 🎨 Features Showcase

- **Glassmorphism Design**: Modern frosted glass effect with backdrop blur
- **Gradient Backgrounds**: Dynamic color gradients based on weather conditions
- **Smooth Animations**: Fade-in effects and floating weather icons
- **Responsive Layout**: Adapts beautifully to desktop, tablet, and mobile screens
- **Dark Theme**: Eye-friendly dark color scheme

## 📂 Project Structure

```
weather_app/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── SearchHistory.js
│   ├── routes/
│   │   ├── weather.js
│   │   └── user.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.jsx
│   │   │   ├── CurrentWeather.jsx
│   │   │   ├── Forecast.jsx
│   │   │   └── Favorites.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── Login.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── weatherIcons.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── .env
└── README.md
```

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check if the connection string in `.env` is correct

**API Key Error:**
- Verify your OpenWeatherMap API key is active
- Note: New API keys may take a few hours to activate

**CORS Error:**
- Ensure backend `FRONTEND_URL` in `.env` matches your frontend URL
- Check if both servers are running

## 📝 API Endpoints

### Weather Routes
- `GET /api/weather/current/:city` - Get current weather by city
- `GET /api/weather/forecast/:city` - Get 5-day forecast by city
- `GET /api/weather/coordinates?lat=&lon=` - Get weather by coordinates
- `GET /api/weather/coordinates/forecast?lat=&lon=` - Get forecast by coordinates

### User Routes
- `POST /api/user/register` - Register new user
- `POST /api/user/login` - Login user
- `GET /api/user/favorites` - Get user favorites (auth required)
- `POST /api/user/favorites` - Add favorite location (auth required)
- `DELETE /api/user/favorites/:id` - Remove favorite (auth required)
- `GET /api/user/history` - Get search history (auth required)
- `POST /api/user/history` - Add to search history (auth required)

## 📄 License

This project is created for educational purposes as a MERN stack internship project.

## 👨‍💻 Author

Built with ❤️ for MERN Stack Internship

---

**Happy Coding! 🌤️**
