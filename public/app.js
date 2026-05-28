const API_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken');
let currentUser = JSON.parse(localStorage.getItem('currentUser'));

// Switch between login and register tabs
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
  
  event.target.classList.add('active');
  document.getElementById(`${tab}-form`).classList.add('active');
}

// Register
document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const registerData = {
    name: document.getElementById('register-name').value,
    email: document.getElementById('register-email').value,
    password: document.getElementById('register-password').value,
    age: document.getElementById('register-age').value,
    weight: document.getElementById('register-weight').value,
    height: document.getElementById('register-height').value,
  };

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registerData),
    });

    const data = await response.json();
    
    if (response.ok) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('currentUser', JSON.stringify(data.user));
      authToken = data.token;
      currentUser = data.user;
      showDashboard();
    } else {
      document.getElementById('register-error').textContent = data.message;
    }
  } catch (error) {
    document.getElementById('register-error').textContent = 'Registration failed';
    console.error('Registration error:', error);
  }
});

// Login
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const loginData = {
    email: document.getElementById('login-email').value,
    password: document.getElementById('login-password').value,
  };

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loginData),
    });

    const data = await response.json();
    
    if (response.ok) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('currentUser', JSON.stringify(data.user));
      authToken = data.token;
      currentUser = data.user;
      showDashboard();
    } else {
      document.getElementById('login-error').textContent = data.message;
    }
  } catch (error) {
    document.getElementById('login-error').textContent = 'Login failed';
    console.error('Login error:', error);
  }
});

// Add Workout
document.getElementById('workout-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const workoutData = {
    exerciseType: document.getElementById('exercise-type').value,
    duration: parseInt(document.getElementById('duration').value),
    caloriesBurned: parseInt(document.getElementById('calories').value),
    intensity: document.getElementById('intensity').value,
    notes: document.getElementById('notes').value,
  };

  try {
    const response = await fetch(`${API_URL}/workouts/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      },
      body: JSON.stringify(workoutData),
    });

    const data = await response.json();
    
    if (response.ok) {
      document.getElementById('workout-form').reset();
      loadWorkouts();
    } else {
      alert(data.message);
    }
  } catch (error) {
    alert('Failed to add workout');
    console.error('Workout error:', error);
  }
});

// Load Workouts
async function loadWorkouts() {
  try {
    const response = await fetch(`${API_URL}/workouts`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
      },
    });

    const workouts = await response.json();
    displayWorkouts(workouts);
    updateStats(workouts);
  } catch (error) {
    console.error('Error loading workouts:', error);
  }
}

// Display Workouts
function displayWorkouts(workouts) {
  const workoutsList = document.getElementById('workouts-list');
  
  if (workouts.length === 0) {
    workoutsList.innerHTML = '<p class="no-data">No workouts yet. Start by adding one!</p>';
    return;
  }

  workoutsList.innerHTML = workouts.map(workout => `
    <div class="workout-card">
      <div class="workout-card-header">
        <h3 class="workout-card-title">${workout.exerciseType}</h3>
        <div class="workout-card-date">${new Date(workout.date).toLocaleDateString()}</div>
      </div>
      <div class="workout-card-details">
        <div class="detail-item">
          <span class="detail-label">Duration</span>
          <span class="detail-value">${workout.duration} min</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Calories Burned</span>
          <span class="detail-value">${workout.caloriesBurned} cal</span>
        </div>
        <div class="detail-item">
          <span class="detail-label">Intensity</span>
          <span class="intensity-badge intensity-${workout.intensity.toLowerCase()}">${workout.intensity}</span>
        </div>
      </div>
      ${workout.notes ? `<div class="workout-card-notes"><strong>Notes:</strong> ${workout.notes}</div>` : ''}
      <div class="workout-card-actions">
        <button class="btn-danger" onclick="deleteWorkout('${workout._id}')">Delete</button>
      </div>
    </div>
  `).join('');
}

// Update Stats
function updateStats(workouts) {
  const totalWorkouts = workouts.length;
  const totalCalories = workouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);

  document.getElementById('total-workouts').textContent = totalWorkouts;
  document.getElementById('total-calories').textContent = totalCalories;
  document.getElementById('total-duration').textContent = totalDuration + ' min';
}

// Delete Workout
async function deleteWorkout(workoutId) {
  if (!confirm('Are you sure you want to delete this workout?')) return;

  try {
    const response = await fetch(`${API_URL}/workouts/${workoutId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${authToken}`,
      },
    });

    if (response.ok) {
      loadWorkouts();
    } else {
      alert('Failed to delete workout');
    }
  } catch (error) {
    console.error('Delete error:', error);
  }
}

// Show Dashboard
function showDashboard() {
  document.getElementById('auth-section').style.display = 'none';
  document.getElementById('dashboard-section').style.display = 'block';
  loadWorkouts();
}

// Logout
function logout() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
  authToken = null;
  currentUser = null;
  document.getElementById('auth-section').style.display = 'flex';
  document.getElementById('dashboard-section').style.display = 'none';
  document.getElementById('login-form').reset();
  document.getElementById('register-form').reset();
}

// Check if user is already logged in
if (authToken && currentUser) {
  showDashboard();
}
