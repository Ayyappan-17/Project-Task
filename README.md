NASA APOD Explorer

A full-stack application that displays NASA’s Astronomy Picture of the Day using a secure backend API built with Spring Boot and a modern React frontend.

🌌 Project Overview

NASA APOD Explorer is a two-component product:

1. Backend (Spring Boot)

Fetches APOD data from NASA’s public API

Implements caching with Caffeine (expiry + max size)

Externalized & secure NASA API key

Follows RESTful best practices

Provides simplified, clean endpoints for the frontend

Runs fully on local environment

2. Frontend (React)

Displays today's APOD with title, explanation, and media

Date picker to view APOD from any past date

Gallery view for browsing recent APODs

Detailed view with metadata

Fully responsive and visually appealing UI

✨ Features
🔧 Backend Features

✔ REST-compliant API

✔ NASA API integration

✔ Caffeine caching for speed & reduced API calls

✔ Robust error handling

✔ Configurable via application.properties

✔ Runs on localhost:8080

Available API Endpoints
Endpoint	Method	Description
/api/apod/today	GET	Returns today’s APOD
/api/apod/date?date=YYYY-MM-DD	GET	Returns APOD for a specific date
/api/apod/recent?days=N	GET	Returns APODs for the last N days
🎨 Frontend Features

✔ Homepage showing today's APOD

✔ Calendar date picker

✔ Recent APOD gallery

✔ Individual image detail view

✔ Responsive design (desktop + mobile)

✔ NASA space-themed UI

Frontend runs on:
👉 http://localhost:5173

🛠️ Tech Stack
Backend

Java 17+

Spring Boot

Spring Web

Spring Cache

Caffeine Cache

Maven

Frontend

React (Vite or CRA)

Axios / Fetch API

HTML, CSS, JavaScript

Responsive Design

▶️ Running the Project
1️⃣ Backend Setup (Spring Boot)
Install dependencies
cd backend
mvn clean install

Configure NASA API Key

In src/main/resources/application.properties:

nasa.api.key=YOUR_NASA_KEY
nasa.api.url=https://api.nasa.gov/planetary/apod

Start the backend server
mvn spring-boot:run


Backend available at:
👉 http://localhost:8080

2️⃣ Frontend Setup (React)
Install packages
cd frontend
npm install

Start the frontend
npm run dev


Frontend available at:
👉 http://localhost:5173

🔐 NASA API Key Security

API key is stored only in backend (never exposed to browser).

Key is externalized in properties file.

Frontend interacts only with backend, not NASA directly.

Environment files excluded using .gitignore.

💾 Caching (Caffeine)

Backend uses Caffeine to reduce repeated NASA API calls and improve speed.

Example configuration:

maximumSize=100
expireAfterWrite=10m



📦 Deployment Notes

Both components run locally 
