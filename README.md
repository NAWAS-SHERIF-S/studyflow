# Study Planner - Full Stack Application

This is a comprehensive web-based application designed to help students organize their academic life, generate study plans, manage flashcards, and track progress.

The project is split into two parts:
1. **Frontend:** React application built with Vite and Tailwind CSS.
2. **Backend:** Node.js + Express API connected to a MongoDB database.

---

## Prerequisites

Before you start, make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) (Running locally on `mongodb://localhost:27017`)

---

## Step-by-Step Setup Guide

### 1. Start MongoDB Server
Ensure your local MongoDB server is running in the background. If you have MongoDB installed as a service (which is default on Windows), it should start automatically.

### 2. Run the Backend Server
The backend handles authentication, study plans, and saves data to your database.
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies (only needed the first time):
   ```bash
   npm install
   ```
3. Start the Express server:
   ```bash
   npm start
   ```
*You should see a message saying "Server running on port 5000" and "MongoDB Connected: ...".*

### 3. Run the Frontend Dev Server
The frontend is the visual UI you interact with in your browser.
1. Open a **new** terminal window and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies (only needed the first time):
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
*You should see a message that the frontend is running on `http://localhost:5173/studyflow/`.*

### 4. Use the Application
1. Open your web browser and go to: **[http://localhost:5173/studyflow/](http://localhost:5173/studyflow/)**
2. **Sign Up:** Create a new account. Your data will be saved securely to the MongoDB database.
3. Configure your exam dates and study schedule on the Dashboard to see your customized plans!
