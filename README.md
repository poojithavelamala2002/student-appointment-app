# 🎓 College Appointment Booking System (Backend)

## 📌 Overview

This project is a backend API system built using **Node.js, Express, and MongoDB** that allows students to book appointments with professors.

It supports:

* User authentication (Student & Professor)
* Professor availability management
* Appointment booking system
* Appointment cancellation system

---

## 🚀 Features

### 👤 Authentication

* Students and Professors can register and login
* Role-based system (`student` / `professor`)

### 🕒 Availability Management

* Professors can add available time slots
* Slots are stored and tracked in database

### 📅 Appointment Booking

* Students can view available slots
* Students can book appointments
* Booked slots become unavailable

### ❌ Appointment Cancellation

* Professors can cancel appointments
* Cancelled slots become available again

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB Atlas
* **Testing Tool:** Postman

---

## 📂 Project Structure

```
college-appointment-system
│
├── models/
│   ├── User.js
│   ├── Availability.js
│   └── Appointment.js
│
├── routes/
│   ├── userRoutes.js
│   ├── availabilityRoutes.js
│   └── appointmentRoutes.js
│
├── .env
├── server.js
├── package.json
```

---

## 🧠 Database Design

### 1️⃣ Users Collection

Stores both students and professors.

```
{
  name: String,
  email: String,
  password: String,
  role: "student" | "professor"
}
```

---

### 2️⃣ Availability Collection

Stores available time slots of professors.

```
{
  professorId: ObjectId,
  time: String,
  isBooked: Boolean
}
```

---

### 3️⃣ Appointments Collection

Stores booked appointments.

```
{
  studentId: ObjectId,
  professorId: ObjectId,
  time: String,
  status: "booked"
}
```

---

## 🔄 API Flow (How System Works)

1. User logs in (Student / Professor)
2. Professor adds available time slots
3. Student views available slots
4. Student books a slot
5. Slot becomes unavailable
6. Professor cancels appointment
7. Slot becomes available again

---

## 📡 API Endpoints

### 🔐 User APIs

#### Register User

```
POST /api/users/create
```

#### Login User

```
POST /api/users/login
```

---

### 🕒 Availability APIs

#### Add Slot (Professor)

```
POST /api/availability/add
```

#### Get Available Slots

```
GET /api/availability/slots/:professorId
```

---

### 📅 Appointment APIs

#### Book Appointment (Student)

```
POST /api/appointments/book
```

#### Cancel Appointment (Professor)

```
DELETE /api/appointments/cancel/:id
```

---

## 🧪 Testing (Postman)

Steps to test:

1. Create users (student & professor)
2. Login both users
3. Professor adds time slots
4. Student fetches available slots
5. Student books a slot
6. Professor cancels appointment
7. Verify slot becomes available again

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```
git clone <your-repo-link>
cd college-appointment-system
```

### 2. Install Dependencies

```
npm install
```

### 3. Setup Environment Variables

Create `.env` file:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 4. Run Server

```
npm start
```

---

## ✅ Expected Behavior

* Only available slots are shown
* A slot cannot be double-booked
* Cancelling restores slot availability

---

## ⚠️ Limitations

* Passwords are stored in plain text (for simplicity)
* No JWT authentication implemented

---

## 📌 Future Improvements

* Add JWT authentication
* Password hashing using bcrypt
* Role-based authorization middleware
* Add frontend UI
* Add date-based scheduling

---

## 👩‍💻 Author

**Poojitha Velamala**

---

## 🎯 Conclusion

This project demonstrates:

* REST API development
* Database design with MongoDB
* Real-world booking system logic
* Clean backend architecture

---
