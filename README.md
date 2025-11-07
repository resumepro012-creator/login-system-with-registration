A simple MERN Stack Authentication System that allows users to sign up and log in securely using MongoDB, Express.js, React, and Node.js.

Features
User Registration (Sign Up)
User Login with Email or Username
Passwords securely hashed using bcryptjs
MongoDB for persistent data storage
Express.js REST API backend
React frontend with Axios integration
Proper error handling and response messages

project-folder/
│
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── userRoutes.js
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   
│   │   ├── components/
│   │   │   └── SimpleLoginCard.jsx
├            ── SignupPage.jsx
             └── LoginPage.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md

---

## ⚙️ Technologies Used

| Area | Technology |
|------|-------------|
| Frontend | React (Vite), Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Security | bcryptjs |
| Dev Tools | Nodemon, dotenv |

---

## 📦 Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/resumepro012/mern-auth-app.git
cd mern-auth-app

2️⃣ Setup Backend
cd backend
npm install


Create a .env file inside the backend folder and add the following:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ai_resume


Run the backend server:

npm run server
The backend API will start on
http://localhost:5000

3️⃣ Setup Frontend
cd frontend
npm install
npm run dev


 The frontend will start on
http://localhost:5173

API Endpoints
Method	Endpoint	Description
POST	/api/users/register	Register a new user
POST	/api/users/login	Log in with email or username

Future Improvements

Add JWT Authentication for secure login sessions

Password reset functionality

Profile management

Deployment on Render / Vercel

Author

Mehak Iqbal, Rafay Saleem
📧 resumepro012@gmail.com

🌐 GitHub: github.com/resumepro012