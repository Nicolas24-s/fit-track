# Fit Track - Fitness Tracker Application

A full-stack fitness tracking application built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

- **User Authentication**: Secure registration and login with JWT
- **Workout Tracking**: Add and track workouts with exercise type, duration, calories, and intensity
- **Dashboard**: View statistics including total workouts, calories burned, and duration
- **Responsive Design**: Beautiful, mobile-friendly interface
- **Workout Management**: View, add, and delete workouts
- **User Profiles**: Store user information (age, weight, height)

## Tech Stack

**Frontend:**
- HTML5
- CSS3
- Vanilla JavaScript

**Backend:**
- Node.js
- Express.js
- MongoDB
- JWT (JSON Web Tokens)
- Bcrypt (Password hashing)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or cloud instance)

### Setup Steps

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd fit-track
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/fit-track
   JWT_SECRET=your_secure_jwt_secret_key
   NODE_ENV=development
   ```

5. **Start MongoDB:**
   ```bash
   mongod
   ```

6. **Start the server:**
   ```bash
   npm start
   # or for development with auto-reload:
   npm run dev
   ```

7. **Access the application:**
   - Open your browser and go to `http://localhost:5000`

## Project Structure

```
fit-track/
├── public/
│   ├── index.html          # Main HTML file
│   ├── styles.css          # Styling
│   └── app.js              # Frontend JavaScript
├── models/
│   ├── User.js             # User schema
│   └── Workout.js          # Workout schema
├── routes/
│   ├── auth.js             # Authentication routes
│   └── workouts.js         # Workout CRUD routes
├── server.js               # Express server setup
├── package.json            # Dependencies
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Workouts
- `GET /api/workouts` - Get all workouts (requires auth)
- `POST /api/workouts/add` - Add new workout (requires auth)
- `GET /api/workouts/:id` - Get single workout (requires auth)
- `PUT /api/workouts/:id` - Update workout (requires auth)
- `DELETE /api/workouts/:id` - Delete workout (requires auth)

## Usage

1. **Register**: Create a new account with email and password
2. **Login**: Login with your credentials
3. **Add Workout**: Fill in the workout form with:
   - Exercise type (Running, Cycling, Swimming, etc.)
   - Duration in minutes
   - Calories burned
   - Intensity level
   - Optional notes
4. **View Stats**: See your dashboard statistics
5. **Manage Workouts**: View and delete your workouts

## Future Enhancements

- Workout history charts and graphs
- Goal setting and tracking
- Social features (friends, sharing)
- Mobile app version
- Advanced analytics
- Workout recommendations
- Integration with wearable devices

## License

MIT License

## Support

For issues or questions, please create an issue in the repository.
