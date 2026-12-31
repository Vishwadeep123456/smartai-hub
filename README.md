# 🚀 SmartAI Hub – AI SaaS Platform

**SmartAI Hub** is a modern AI-powered SaaS platform designed to provide intelligent AI tools through a user-friendly web application. Users can access AI-powered chat features, manage their subscriptions, and upgrade their plans using secure online payments.

## ✨ Features

- 🔐 User Registration and Login
- 🤖 AI Chatbot Integration
- 💬 AI Chat Sessions
- 📊 User Dashboard
- 💳 Razorpay Payment Integration
- 📦 Multiple Subscription Plans
- 👤 User Profile Management
- 📜 Payment History
- 🔄 Subscription Management
- 🔒 JWT Authentication
- 📱 Responsive User Interface

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- React Router DOM
- CSS3
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- REST API

### Payment Gateway
- Razorpay

### Development Tools
- Visual Studio Code
- Git & GitHub
- Postman
- npm

## 📁 Project Structure

```text
smartai-hub/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## 💳 Subscription Plans

| Plan | Price |
|---|---:|
| Free | ₹0 |
| Starter | ₹199/month |
| Pro | ₹499/month |
| Premium | ₹999/month |

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/smartai-hub.git
```

### 2. Navigate to Project

```bash
cd smartai-hub
```

### 3. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Start backend:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application:

```text
http://localhost:5173
```

The Vite development server may use another port if 5173 is already occupied.

## 🔐 Environment Variables

Never upload your `.env` file or secret API keys to GitHub.

Keep all sensitive credentials private.

## 📸 Application Modules

- Home Page
- Login & Registration
- User Dashboard
- AI Chat
- Pricing Plans
- Checkout
- Payment Success & Failure
- My Subscription
- Payment History
- User Profile

## 🎯 Project Objective

The main objective of SmartAI Hub is to develop a scalable AI-based SaaS application where users can access AI-powered services and manage their subscriptions through a secure and intuitive platform.

## 👨‍💻 Developer

**Vishwadeep Kumar Dubey**

Full Stack MERN Stack Developer

- GitHub: [Vishwadeep123456](https://github.com/Vishwadeep123456)

---

⭐ If you like this project, consider giving it a star!