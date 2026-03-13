# Calendly Clone – Scheduling Platform

A full-stack scheduling and booking platform inspired by Calendly.
This application allows users to create event types, set their availability, and let others book available time slots through a public booking page.

This project was developed as part of the **Scaler SDE Internship Assignment** to demonstrate full-stack development skills and system design understanding.

---

## Features

* Create and manage event types
* Set availability for meetings
* Public booking page for scheduling meetings
* Real-time time-slot selection
* Prevent double booking of time slots
* Simple and clean Calendly-like UI
* Full-stack architecture (Frontend + Backend + Database)

---

## Tech Stack

### Frontend

* React
* React Router
* Vite
* Tailwind CSS / CSS
* React Day Picker (for calendar UI)

### Backend

* Node.js
* Express.js

### Database

* MongoDB (MongoDB was selected over relational databases like PostgreSQL or MySQL because scheduling data such as event configurations, availability slots, and bookings can vary in structure. The document-oriented model allows flexible schema design and easy storage of nested data like time slots within events. This reduces the need for complex joins and accelerates development for a prototype scheduling system.*


### Tools

* Git
* GitHub
* VS Code

---

## Project Structure

```
calendly-clone
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## System Workflow

1. User creates an event type (e.g., 30-minute meeting).
2. User sets their available time slots.
3. A public booking page is generated.
4. Another user selects a date and available slot.
5. The system stores the booking and blocks that slot from further bookings.

---

## Installation & Setup

### 1. Clone the Repository

```
git clone https://github.com/YOUR_USERNAME/calendly-clone.git
```

```
cd calendly-clone
```

---

### 2. Setup Backend

```
cd backend
npm install
```

Create a `.env` file:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Run backend:

```
npm start
```

---

### 3. Setup Frontend

Open a new terminal:

```
cd frontend
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

Backend runs on:

```
http://localhost:5000
```

---

## API Endpoints (Example)

### Create Event

```
POST /api/events
```

### Get Events

```
GET /api/events
```

### Book Time Slot

```
POST /api/bookings
```

### Get Available Slots

```
GET /api/availability
```

---

## Future Improvements

* Google Calendar integration
* Email notifications for bookings
* User authentication
* Time zone handling
* Reschedule and cancel meetings
* Deployment on cloud (Vercel / Render)

---

## Assignment Context

This project was built as part of the **Scaler SDE Internship Assignment**, focusing on:

* Full-stack development
* REST API design
* Database integration
* Clean UI/UX similar to Calendly
* Proper project structure and GitHub documentation

---

## Author

**Palak Methi**

Computer Science Student
Full-Stack Development Enthusiast
