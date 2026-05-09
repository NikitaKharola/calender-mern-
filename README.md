# 📅 MERN Calendar Application
## A Complete Full-Stack Web Development Project
---
## 📖 Table of Contents

1. [Project Overview](#project-overview)
2. [What is MERN Stack?](#what-is-mern-stack)
3. [Project Learning Objectives](#project-learning-objectives)
4. [Project Features](#project-features)
5. [Technology Stack](#technology-stack)
6. [System Requirements](#system-requirements)
7. [Installation Guide](#installation-guide)
8. [How to Use the Application](#how-to-use-the-application)
9. [Project Architecture](#project-architecture)
10. [Database Design](#database-design)
11. [API Endpoints](#api-endpoints)
12. [Authentication & Security](#authentication--security)
13. [Code Structure & Explanation](#code-structure--explanation)
14. [Key Concepts Demonstrated](#key-concepts-demonstrated)
15. [How to Test](#how-to-test)
16. [Troubleshooting](#troubleshooting)
17. [Learning Resources](#learning-resources)
---
## 📌 Project Overview
### **What is This Project?**

This is a **full-stack web application** for managing personal and professional calendar events. It demonstrates a complete real-world application built using the MERN stack (MongoDB, Express.js, React, Node.js).

### **Why This Project?**

This project is designed to learn:
- How modern web applications are built
- Frontend-Backend communication
- Database design and management
- User authentication and authorization
- Full CRUD operations
- Best practices in web development

### **Target Users**
- Anyone wanting to manage their events

---

## 🔧 What is MERN Stack?

### **MERN is an acronym for:**

| Term | Definition | Purpose |
|------|-----------|---------|
| **M** | MongoDB | Database (stores data) |
| **E** | Express.js | Backend framework (handles requests) |
| **R** | React | Frontend library (builds UI) |
| **N** | Node.js | JavaScript runtime (runs server) |

### **How They Work Together:**

```
[User Browser] 
     ↓↑ (React)
   Frontend (http://localhost:3000)
     ↓↑ (Axios API calls)
   Express.js API (http://localhost:5000)
     ↓↑ (Mongoose queries)
   MongoDB Database (localhost:27017)
```

### **Simple Explanation:**

1. **MongoDB** - Where data lives (like a filing cabinet)
2. **Express.js** - Handles requests from frontend (like a receptionist)
3. **React** - What users see and interact with (like a beautiful form)
4. **Node.js** - Runs the backend code (like the brain of the operation)

---

## 🎓 Project Learning Objectives

After studying this project, students will understand:

### **Frontend Development (React)**
- ✅ Component-based architecture
- ✅ State management with hooks (useState, useEffect)
- ✅ Routing with React Router
- ✅ API integration with Axios
- ✅ Form handling and validation
- ✅ Authentication token management
- ✅ Responsive CSS design

### **Backend Development (Node.js & Express.js)**
- ✅ RESTful API design
- ✅ Middleware implementation
- ✅ Authentication with JWT
- ✅ Password hashing with bcryptjs
- ✅ Error handling
- ✅ CORS configuration
- ✅ Environment variables

### **Database Design (MongoDB)**
- ✅ Schema design with Mongoose
- ✅ Data relationships (User → Events)
- ✅ CRUD operations
- ✅ Data validation
- ✅ Indexing for performance

### **Full-Stack Concepts**
- ✅ Client-server architecture
- ✅ Request-Response cycle
- ✅ Authentication flow
- ✅ Security best practices
- ✅ Real-world application patterns

---

## ✨ Project Features

### **1. User Authentication**

**What it does:**
- Users can create new accounts (Register)
- Users can login with email and password
- Sessions are secured with JWT tokens
- Passwords are encrypted for safety

**Educational Value:**
- Shows how to secure user data
- Demonstrates JWT token implementation
- Shows password hashing techniques

### **2. Calendar Interface**

**What it does:**
- Interactive monthly calendar view
- Navigate between months easily
- Current date highlighted
- Beautiful, modern UI

**Educational Value:**
- React component design
- Date manipulation with libraries
- User interface best practices

### **3. Event Management (CRUD)**

**What it does:**
- **Create** - Add new events by clicking dates
- **Read** - View all events on calendar
- **Update** - Edit event details
- **Delete** - Remove unwanted events

**Educational Value:**
- Complete CRUD operations
- API integration
- User data isolation (users only see their events)

### **4. Event Details**

**What it does:**
- Event title and description
- Start and end times
- Category (Work, Personal, Meeting, Birthday, Other)
- Custom colors for each event
- Optional reminders

**Educational Value:**
- Form design and validation
- Database schema design
- Data relationships

---

## 🛠️ Technology Stack

### **Frontend Technologies**

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2 | User interface |
| React Router | 6.16 | Page navigation |
| Axios | 1.5 | API communication |
| React Big Calendar | 1.8 | Calendar component |
| Moment.js | 2.29 | Date handling |
| Vite | 4.4 | Build tool |
| CSS3 | Latest | Styling |

**What Each Does:**
- **React** - Makes the UI interactive
- **React Router** - Handles page navigation
- **Axios** - Sends/receives data from backend
- **React Big Calendar** - Provides calendar functionality
- **Moment.js** - Makes working with dates easier

### **Backend Technologies**

| Technology | Version | Purpose |
|-----------|---------|---------|
| Node.js | 14+ | Runtime environment |
| Express.js | 4.18 | Web framework |
| MongoDB | 7.5 | Database |
| Mongoose | 7.5 | Database ORM |
| JWT | 9.1 | Authentication |
| bcryptjs | 2.4 | Password hashing |
| CORS | 2.8 | Cross-origin requests |
| dotenv | 16.3 | Environment variables |

**What Each Does:**
- **Node.js** - Runs JavaScript on server
- **Express.js** - Manages requests and responses
- **MongoDB** - Stores user and event data
- **Mongoose** - Makes working with MongoDB easier
- **JWT** - Creates secure authentication tokens
- **bcryptjs** - Encrypts passwords safely
- **CORS** - Allows frontend to talk to backend
- **dotenv** - Keeps secrets secure

---

## 💻 System Requirements

### **Minimum Requirements**

```
Operating System: Windows 10, macOS 10.12+, or Linux
RAM: 4GB minimum (8GB recommended)
Storage: 500MB free space
Network: Internet connection
```

### **Software to Install**

#### **1. Node.js & npm**
- Download: https://nodejs.org/ (LTS version)
- Includes npm (package manager)
- Verify: `node --version` and `npm --version`

#### **2. MongoDB**
- Download: https://www.mongodb.com/try/download/community
- Community Edition (free)
- Verify: `mongosh`

#### **3. Git** (Optional but recommended)
- Download: https://git-scm.com/
- For version control and collaboration

#### **4. Code Editor**
- Visual Studio Code (recommended)
- Download: https://code.visualstudio.com/
- Free and feature-rich

#### **5. Web Browser**
- Chrome, Firefox, Safari, or Edge
- For viewing the application

### **Verify Installation**

```bash
# Check Node.js
node --version
# Output: v18.x.x or higher

# Check npm
npm --version
# Output: 8.x.x or higher

# Check MongoDB
mongosh
# Should connect to MongoDB
# Type: exit (to exit)
```

---

## 📥 Installation Guide

### **Step 1: Prepare Your Computer**

1. **Start MongoDB**
   ```bash
   # Windows: MongoDB automatically starts
   # Mac: brew services start mongodb-community
   # Linux: systemctl start mongod
   
   # Verify it's running:
   mongosh
   # If it connects, you're good! Type: exit
   ```

2. **Open Command Prompt/Terminal**
   - Windows: Press `Windows + R`, type `cmd`
   - Mac: Open Terminal
   - Linux: Open Terminal

### **Step 2: Create Project Folder**

```bash
# Navigate to Desktop or Documents
cd Desktop

# Create project folder
mkdir mern-calendar-app
cd mern-calendar-app
```

### **Step 3: Setup Backend Server**

```bash
# Create server folder
mkdir server
cd server

# Initialize Node.js project
npm init -y

# Install all dependencies
npm install express mongoose cors dotenv bcryptjs jsonwebtoken nodemon
```

**What each dependency does:**
- `express` - Web server framework
- `mongoose` - Database management
- `cors` - Allow frontend to connect
- `dotenv` - Store secret keys
- `bcryptjs` - Encrypt passwords
- `jsonwebtoken` - Create auth tokens
- `nodemon` - Auto-restart server during development

### **Step 4: Create Backend Files**

Inside `server` folder, create these files:

```
server/
├── server.js           (Main server file)
├── .env               (Configuration file)
├── package.json       (Dependencies)
├── models/
│   ├── User.js        (User data structure)
│   └── Event.js       (Event data structure)
├── routes/
│   ├── authRoutes.js  (Login/Register API)
│   └── eventRoutes.js (Event CRUD API)
└── middleware/
    └── auth.js        (Security checks)
```

**Copy code from provided files into each file**

### **Step 5: Create .env File**

In `server` folder, create `.env` file:

```env
MONGODB_URI=mongodb://localhost:27017/mern_calendar
JWT_SECRET=your_super_secret_key_12345
PORT=5000
NODE_ENV=development
```

### **Step 6: Test Backend**

In `server` folder:

```bash
npm start
```

**Expected output:**
```
✓ Server running on http://localhost:5000
✓ MongoDB Connected
```

**Keep this terminal open!**

### **Step 7: Setup Frontend**

Open a **NEW terminal** window:

```bash
# Go back to project folder
cd ..

# Create React app with Vite
npx create-vite@latest client -- --template react
cd client

# Install dependencies
npm install
npm install react-big-calendar moment axios react-router-dom
```

### **Step 8: Create Frontend Files**

Inside `client/src` folder, create:

```
src/
├── components/
│   ├── Calendar.jsx
│   ├── EventModal.jsx
│   ├── Auth.jsx
│   └── ProtectedRoute.jsx
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
├── hooks/
│   └── useAuth.js
├── services/
│   ├── authService.js
│   └── eventService.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

**Copy code from provided files**

### **Step 9: Start Frontend**

In `client` folder:

```bash
npm run dev
```

**Expected output:**
```
➜ Local: http://localhost:3000/
```

### **Step 10: Open Application**

Open browser and go to: **http://localhost:3000**

✅ **Application is running!**

---

## 🎯 How to Use the Application

### **User Journey**

#### **1. Registration (Create Account)**

Steps:
1. You'll see login page (purple background)
2. Click **"Register here"** link
3. Fill in the form:
   - **Name**: Your full name
   - **Email**: Your email (must be unique)
   - **Password**: At least 6 characters
   - **Confirm Password**: Same as above
4. Click **Register** button
5. You'll be logged in and taken to calendar

**Behind the scenes:**
- Your password gets encrypted before storing
- Your account is saved in MongoDB
- A JWT token is created for your session
- Token is stored in browser (localStorage)

#### **2. Login (Access Your Calendar)**

Steps:
1. On login page, enter email and password
2. Click **Login** button
3. System checks if:
   - Email exists in database
   - Password matches (after decryption)
4. If correct, you go to calendar
5. If wrong, you see error message

**Behind the scenes:**
- Your password is checked against stored encrypted version
- New JWT token is created
- Token is sent with every future request for authentication

#### **3. View Calendar**

You'll see:
- **Month view** of current month
- **Day names** (Sun-Sat)
- **Date numbers**
- **Today highlighted** in light blue
- **Navigation buttons** (Today, Back, Next)

**What you can do:**
- Navigate months using Back/Next buttons
- Click any date to create event
- Click event to view/edit/delete

#### **4. Create Event**

Steps:
1. **Click any date** on calendar
2. Modal (popup) opens with form
3. **Fill event details:**
   - **Title** (required): "Team Meeting"
   - **Description**: What's it about?
   - **Start Date & Time**: When does it start?
   - **End Date & Time**: When does it end?
   - **Category**: Choose type (Work, Personal, etc.)
   - **Color**: Pick a color for visibility
   - **Reminder**: Enable if you want notification
4. Click **Create Event** button
5. Event appears on calendar in your chosen color

**Behind the scenes:**
- Event is saved to MongoDB
- Associated with your User ID
- Sent via Axios HTTP request to backend
- Express server validates and saves it

#### **5. Edit Event**

Steps:
1. **Click existing event** on calendar
2. Modal opens with event details
3. **Change any details** you want
4. Click **Update Event** button
5. Changes are immediately reflected on calendar

#### **6. Delete Event**

Steps:
1. **Click event** to open modal
2. Click **Delete** button
3. Confirm deletion
4. Event is removed from calendar

#### **7. Logout**

Steps:
1. Click **Logout** button (top right)
2. You're taken back to login page
3. Your data is still saved for next login

---

## 🏗️ Project Architecture

### **High-Level Architecture**

```
┌─────────────────────────────────────────────────────┐
│                    USER'S BROWSER                   │
│  ┌──────────────────────────────────────────────┐  │
│  │         FRONTEND (React) - Port 3000         │  │
│  │  ┌────────────┐  ┌────────────────────────┐ │  │
│  │  │   Login    │  │   Calendar Dashboard   │ │  │
│  │  │   Form     │  │  - View Events         │ │  │
│  │  │            │  │  - Create Events       │ │  │
│  │  │            │  │  - Edit/Delete Events  │ │  │
│  │  └────────────┘  └────────────────────────┘ │  │
│  └──────────────────────────────────────────────┘  │
└──────────────┬────────────────────────────────────┘
               │ HTTP Requests
               │ JSON Data
               │ JWT Tokens
               ↓
┌──────────────────────────────────────────────────────┐
│              YOUR COMPUTER (Server)                  │
│  ┌────────────────────────────────────────────────┐ │
│  │   BACKEND (Node.js + Express) - Port 5000    │ │
│  │  ┌──────────────┐  ┌──────────────────────┐  │ │
│  │  │ Auth Routes  │  │  Event Routes        │  │ │
│  │  │ - Register   │  │  - Create (POST)     │  │ │
│  │  │ - Login      │  │  - Read (GET)        │  │ │
│  │  │ - JWT Token  │  │  - Update (PUT)      │  │ │
│  │  │              │  │  - Delete (DELETE)   │  │ │
│  │  └──────────────┘  └──────────────────────┘  │ │
│  │              │                                 │ │
│  │              │ Mongoose Queries               │ │
│  │              ↓                                 │ │
│  │  ┌────────────────────────────────────────┐  │ │
│  │  │    DATABASE (MongoDB) - Port 27017     │  │ │
│  │  │  ┌─────────────┐  ┌───────────────┐   │  │ │
│  │  │  │  Users      │  │  Events       │   │  │ │
│  │  │  │  Collection │  │  Collection   │   │  │ │
│  │  │  │             │  │               │   │  │ │
│  │  │  │ - name      │  │ - title       │   │  │ │
│  │  │  │ - email     │  │ - description │   │  │ │
│  │  │  │ - password  │  │ - startDate   │   │  │ │
│  │  │  └─────────────┘  │ - endDate     │   │  │ │
│  │  │                   │ - userId      │   │  │ │
│  │  │                   └───────────────┘   │  │ │
│  │  └────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────┘
```

### **Request-Response Flow Example**

#### **Example: Creating an Event**

```
1. User enters event details in React form
   ↓
2. User clicks "Create Event" button
   ↓
3. React sends POST request to backend:
   POST http://localhost:5000/api/events
   Headers: { Authorization: "Bearer jwt_token" }
   Body: { title: "Meeting", startDate: "...", ... }
   ↓
4. Express server receives request
   ↓
5. Middleware checks JWT token (is user logged in?)
   ↓
6. If valid, handler function processes request
   ↓
7. Mongoose saves event to MongoDB
   ↓
8. MongoDB returns saved event with ID
   ↓
9. Express sends response back to React:
   Status: 201 (Created)
   Body: { _id: "123", title: "Meeting", ... }
   ↓
10. React receives response and:
    - Adds event to calendar
    - Closes modal
    - Shows success message
    ↓
11. User sees event on calendar!
```

---

## 🗄️ Database Design

### **What is a Database?**

A database is like a digital filing cabinet where all data is organized and stored.

### **Our Database Structure**

We use **MongoDB** which stores data in **collections** (like folders) containing **documents** (like files).

### **Users Collection**

This stores information about each user who registers.

```javascript
{
  _id: ObjectId("5f1a2b3c4d5e6f7g8h9i0j1k"),  // Unique ID
  name: "John Doe",                             // User's full name
  email: "john@example.com",                    // Email (unique)
  password: "$2a$10$...(encrypted)...",        // Encrypted password
  createdAt: 2026-05-09T10:30:00.000Z          // Registration date
}
```

**Key Points:**
- `_id` - MongoDB automatically creates unique ID
- `password` - NEVER stored as plain text (always encrypted)
- `email` - Must be unique (no duplicates)
- `createdAt` - Timestamp when user registered

### **Events Collection**

This stores information about calendar events.

```javascript
{
  _id: ObjectId("5f2b3c4d5e6f7g8h9i0j1k2l"),        // Unique ID
  title: "Team Meeting",                             // Event name
  description: "Quarterly review meeting",           // Details
  startDate: 2026-05-15T10:00:00.000Z              // When it starts
  endDate: 2026-05-15T11:00:00.000Z,               // When it ends
  category: "Meeting",                              // Type
  color: "#3498db",                                 // Display color
  userId: ObjectId("5f1a2b3c4d5e6f7g8h9i0j1k"),    // Which user's event?
  reminder: true,                                   // Send reminder?
  reminderTime: 15,                                 // Minutes before
  createdAt: 2026-05-09T12:00:00.000Z,             // When created
  updatedAt: 2026-05-09T12:00:00.000Z              // When last edited
}
```

**Key Points:**
- `userId` - Links event to specific user (relationship)
- `startDate` & `endDate` - ISOString format (standard format)
- `color` - Hex color code (#RGB format)
- `createdAt` & `updatedAt` - Automatic timestamps

### **Relationship Between Collections**

```
Users Collection
│
├─ John (ID: 123)
│  └─ Events
│     ├─ Team Meeting
│     ├─ Doctor Appointment
│     └─ Birthday Party
│
└─ Jane (ID: 456)
   └─ Events
      ├─ Project Deadline
      └─ Conference Call
```

**Important:** Each user only sees their own events (security feature).

---

## 🔌 API Endpoints

### **What is an API?**

API = Application Programming Interface

Think of it as a waiter in a restaurant:
- Customer (Frontend) tells waiter what they want
- Waiter goes to kitchen (Backend)
- Kitchen prepares food (Database)
- Waiter brings food back to customer

### **Our API Endpoints**

#### **Authentication Endpoints**

##### **1. Register New User**
```
POST /api/auth/register

Purpose: Create a new user account

Request (what frontend sends):
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456",
  "passwordConfirm": "123456"
}

Response (what backend returns):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}

What happens:
1. Backend checks if email already exists
2. Password is encrypted using bcryptjs
3. User document is created in MongoDB
4. JWT token is generated for authentication
5. Token and user info sent back to frontend
```

##### **2. Login User**
```
POST /api/auth/login

Purpose: Verify user credentials and create session

Request:
{
  "email": "john@example.com",
  "password": "123456"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}

What happens:
1. Backend finds user by email
2. Compares provided password with encrypted password
3. If match, generates JWT token
4. Token sent to frontend and stored in browser
```

#### **Event Endpoints**

##### **3. Get All Events**
```
GET /api/events

Purpose: Retrieve all events for logged-in user

Headers (required):
{
  "Authorization": "Bearer eyJhbGciOiJIUzI1NiIs..."
}

Response:
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Team Meeting",
    "startDate": "2026-05-15T10:00:00Z",
    "endDate": "2026-05-15T11:00:00Z",
    "category": "Meeting",
    "color": "#3498db",
    "userId": "507f1f77bcf86cd799439011"
  },
  { ... more events ... }
]

What happens:
1. Middleware verifies JWT token
2. Backend finds user from token
3. Database returns only that user's events
4. Events sent to frontend
```

##### **4. Create New Event**
```
POST /api/events

Purpose: Add a new event to calendar

Headers:
{
  "Authorization": "Bearer eyJhbGciOiJIUzI1NiIs..."
}

Request:
{
  "title": "Doctor Appointment",
  "description": "Annual checkup",
  "startDate": "2026-05-20T14:00:00",
  "endDate": "2026-05-20T15:00:00",
  "category": "Personal",
  "color": "#10b981",
  "reminder": true,
  "reminderTime": 30
}

Response:
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "Doctor Appointment",
  "description": "Annual checkup",
  "startDate": "2026-05-20T14:00:00.000Z",
  "endDate": "2026-05-20T15:00:00.000Z",
  "category": "Personal",
  "color": "#10b981",
  "userId": "507f1f77bcf86cd799439011",
  "reminder": true,
  "reminderTime": 30,
  "createdAt": "2026-05-09T12:00:00.000Z"
}

What happens:
1. Token verified
2. Event data validated
3. Event saved to MongoDB with user ID
4. Response with new event returned
5. Frontend adds event to calendar
```

##### **5. Update Event**
```
PUT /api/events/:id

Purpose: Edit an existing event

Headers:
{
  "Authorization": "Bearer eyJhbGciOiJIUzI1NiIs..."
}

Request:
{
  "title": "Updated Doctor Appointment"
}

Response:
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "Updated Doctor Appointment",
  "startDate": "2026-05-20T14:00:00.000Z",
  "category": "Personal",
  ... (other fields)
}

What happens:
1. Backend finds event by ID
2. Checks if user owns this event
3. Updates only provided fields
4. Returns updated event
5. Frontend refreshes calendar
```

##### **6. Delete Event**
```
DELETE /api/events/:id

Purpose: Remove an event from calendar

Headers:
{
  "Authorization": "Bearer eyJhbGciOiJIUzI1NiIs..."
}

Response:
{
  "message": "Event deleted successfully"
}

What happens:
1. Backend finds event by ID
2. Checks if user owns this event
3. Deletes from MongoDB
4. Returns confirmation message
5. Frontend removes from calendar
```

---

## 🔐 Authentication & Security

### **Why Security Matters**

Imagine your calendar is a diary:
- Only YOU should access YOUR events
- Your password should be secret
- No one should be able to impersonate you

### **How We Secure the Application**

#### **1. Password Encryption (bcryptjs)**

```
User enters password: "123456"
                ↓
bcryptjs hashes it: "$2a$10$...(long encrypted string)..."
                ↓
Stored in database: "$2a$10$..."
                ↓
When user logs in, bcryptjs compares:
   - Entered password: "123456"
   - Stored hash: "$2a$10$..."
   - If they match → Login successful
```

**Why?** If database is hacked, passwords are still secret.

#### **2. JWT Tokens (Authentication)**

```
User logs in successfully
        ↓
Server creates JWT token (like a ticket)
        ↓
Token given to frontend: "eyJhbGciOiJIUzI1NiIs..."
        ↓
Frontend sends token with every request
        ↓
Server verifies token:
   - Is it valid?
   - Is it expired?
   - Does it match the user?
        ↓
If valid → Allow access
If invalid → Deny access (401 error)
```

**Why?** Token proves user is who they claim to be.

#### **3. Password Hashing Formula**

```
Original Password: "MyPassword123"
                ↓
Hash Function: bcryptjs.hash()
                ↓
Hashed Password: "$2a$10$..." (irreversible)
                ↓
When login:
   bcryptjs.compare("MyPassword123", "$2a$10$...")
   → true (match) or false (no match)
```

#### **4. Authorization Checks**

```
User 1 tries to edit User 2's event
                ↓
Backend checks:
   - Is user logged in? (token verification)
   - Does this user own this event? (userId check)
                ↓
If user doesn't own event:
   → Return 403 Forbidden error
   → Event is NOT updated
```

**Why?** Ensures users can't modify others' data.

---

## 💡 Key Concepts Demonstrated

### **1. Component-Based Architecture (React)**

Instead of one big file, React divides UI into small, reusable pieces.

**Example:**
```
App Component
├── Header Component
│   └── Logout Button
├── Calendar Component
│   ├── Month View
│   └── Event Item
├── Modal Component
│   ├── Form Component
│   │   ├── Input Field
│   │   └── Button
```

**Benefits:**
- Easy to understand
- Easy to modify
- Reusable code
- Better organization

### **2. State Management (React Hooks)**

State = Data that changes over time

```javascript
// useState example
const [events, setEvents] = useState([]);

// When event created, update state:
setEvents([...events, newEvent]);
// React automatically re-renders calendar
```

**Concept:** When data changes, UI automatically updates.

### **3. RESTful API Design**

REST = Representational State Transfer

Standard way to design APIs:
```
GET    /api/events          - Read (get all)
GET    /api/events/123      - Read (get one)
POST   /api/events          - Create
PUT    /api/events/123      - Update
DELETE /api/events/123      - Delete

Pattern: HTTP Verb + Resource Name + ID
```

### **4. Middleware (Express.js)**

Middleware = Code that runs before main handler

```
Request → Middleware 1 → Middleware 2 → Handler → Response
          (verify token) (check auth)   (process)

Example - Auth Middleware:
app.use((req, res, next) => {
  // Verify JWT token
  if (token valid) {
    next(); // Continue to handler
  } else {
    return 403 error; // Stop here
  }
});
```

### **5. Data Validation**

Check data is correct BEFORE saving to database.

```
Frontend validation: Quick feedback to user
Backend validation: Prevents bad data in database

Example:
- Title must not be empty
- End time must be after start time
- Email must contain @
- Password must be 6+ characters
```

### **6. Environment Variables**

Keep secrets out of code.

```
❌ Don't do this:
const JWT_SECRET = "my_secret_123"; // Visible in code!

✅ Do this:
const JWT_SECRET = process.env.JWT_SECRET;
// Secret stored in .env file (not committed to git)
```

### **7. Asynchronous Programming**

Database operations take time, don't freeze UI.

```javascript
// Async/Await example
async function getEvents() {
  try {
    const events = await axios.get('/api/events');
    setEvents(events);
  } catch (error) {
    console.error(error);
  }
}
```

**Concept:** While waiting for database, UI stays responsive.

### **8. Error Handling**

Gracefully handle problems.

```javascript
try {
  // Attempt operation
  const result = await saveEvent(event);
} catch (error) {
  // Handle error
  setError(error.message);
  // Show user-friendly message
}
```

---

## ✅ How to Test

### **Test Checklist for Faculty & Students**

#### **Test 1: Registration**

Steps:
1. Go to http://localhost:3000
2. Click "Register here"
3. Fill form with:
   - Name: "Test Student"
   - Email: "test@university.edu"
   - Password: "TestPass123"
   - Confirm: "TestPass123"
4. Click Register

Expected Results:
- ✅ No errors shown
- ✅ Redirected to calendar
- ✅ Welcome message shows your name
- ✅ User appears in MongoDB (check with MongoDB Compass)

#### **Test 2: Login**

Steps:
1. Click Logout
2. Enter email: "test@university.edu"
3. Enter password: "TestPass123"
4. Click Login

Expected Results:
- ✅ Login successful
- ✅ Taken to calendar
- ✅ Same calendar as before

#### **Test 3: Create Event**

Steps:
1. Click on May 15 (in calendar)
2. Modal appears
3. Fill in:
   - Title: "First Test Event"
   - Description: "Testing the app"
   - Category: "Personal"
   - Color: Pick blue color
4. Click Create Event

Expected Results:
- ✅ Modal closes
- ✅ Event appears on May 15 in blue color
- ✅ Event appears in MongoDB

#### **Test 4: Edit Event**

Steps:
1. Click on event you created
2. Modal opens with details
3. Change title to: "Updated Event"
4. Click Update Event

Expected Results:
- ✅ Event title changes on calendar
- ✅ Database is updated

#### **Test 5: Delete Event**

Steps:
1. Click on event
2. Click Delete button
3. Confirm deletion

Expected Results:
- ✅ Event removed from calendar
- ✅ Event removed from database

#### **Test 6: Security Test (Important)**

**Test that users can't see other users' events:**

Steps:
1. Open browser DevTools (F12)
2. Console tab
3. Type: `localStorage.getItem('user')`
4. Note the userId
5. Try to manually construct an event API call with different userId
6. Should get 403 Forbidden error

Expected Results:
- ✅ Can only see own events
- ✅ Can't modify other users' data

#### **Test 7: Mobile Responsiveness**

Steps:
1. Press F12 (DevTools)
2. Click device toggle (mobile icon)
3. Try different screen sizes
4. Try creating/editing events on mobile

Expected Results:
- ✅ UI adjusts to screen size
- ✅ All features work on mobile
- ✅ Text is readable
- ✅ Buttons are clickable

---

## 🐛 Troubleshooting

### **Common Problems & Solutions**

#### **Problem 1: "Cannot find module 'express'"**

```
Error: Cannot find module 'express'
```

**Solution:**
```bash
cd server
npm install
# Reinstall all dependencies
```

#### **Problem 2: "MongoDB Connection Failed"**

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:**
```bash
# Start MongoDB
mongosh
# Keep it running in background
```

#### **Problem 3: "Port 3000 or 5000 already in use"**

```
Error: listen EADDRINUSE :::5000
```

**Solution:**
```bash
# Kill process using port
# Windows:
netstat -ano | findstr :5000
taskkill /PID <number> /F

# Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

#### **Problem 4: "Cannot GET /"**

Means frontend can't connect to backend

**Solution:**
1. Verify backend is running on port 5000
2. Check in `App.jsx`, API_URL is correct: `http://localhost:5000/api`
3. Check CORS is enabled in backend

#### **Problem 5: "White Screen on Frontend"**

**Solution:**
1. Press F12 to open DevTools
2. Check Console tab for errors
3. Check Network tab to see API requests
4. Verify all files have `export default`

#### **Problem 6: "Password doesn't match on login"**

**Solution:**
- Make sure you're typing password correctly
- Try registering a new user
- Check password is at least 6 characters

#### **Problem 7: "Events disappear after refresh"**

This is **normal** for calendar apps if not properly fetching on load.

**Solution:**
- Check `useEffect` in Calendar.jsx is calling `fetchEvents()`
- Verify backend is returning events
- Check localStorage has JWT token

---

## 📚 Learning Resources

### **Recommended Topics to Study**

#### **Frontend (React)**
1. **Component Lifecycle**
   - Hooks (useState, useEffect, useContext)
   - Rendering optimization
   - Resource: React Official Docs

2. **State Management**
   - Local state with hooks
   - Passing props
   - Context API (advanced)

3. **Routing**
   - React Router v6
   - Protected routes
   - Navigation patterns

4. **HTTP Requests**
   - Axios vs Fetch
   - Error handling
   - Loading states

#### **Backend (Node.js & Express)**
1. **Express Basics**
   - Routing
   - Middleware
   - Error handling

2. **Authentication**
   - JWT tokens
   - Password hashing
   - Session management

3. **REST API Design**
   - HTTP methods
   - Status codes
   - Request/Response handling

#### **Database (MongoDB)**
1. **Schema Design**
   - Collections
   - Documents
   - Relationships

2. **Query Operators**
   - Find
   - Update
   - Delete
   - Filtering

3. **Mongoose ODM**
   - Schema definition
   - Model creation
   - Validation

#### **Deployment**
1. **Production Setup**
   - Environment configuration
   - Database hosting (MongoDB Atlas)
   - Server hosting (Heroku, AWS, etc.)

2. **DevOps Basics**
   - Version control (Git)
   - CI/CD pipelines
   - Server monitoring

### **Useful Links**

- **React Docs:** https://react.dev
- **Express Docs:** https://expressjs.com
- **MongoDB Docs:** https://docs.mongodb.com
- **Node.js Docs:** https://nodejs.org/docs
- **JWT Explanation:** https://jwt.io
- **REST API Guide:** https://restfulapi.net

### **YouTube Channels** (for visual learners)
- Traversy Media - Full Stack Development
- The Net Ninja - MERN Stack Series
- Programming with Mosh - Node.js & React

---

## 📊 Project Statistics

```
Frontend:
- 6 React Components
- 3 Custom Hooks
- 2 Services (API integration)
- 1 CSS file (~500 lines)
- Total: ~2000 lines of code

Backend:
- 2 Models (User, Event)
- 2 Route files
- 1 Middleware
- 1 Server setup
- Total: ~1000 lines of code

Database:
- 2 Collections
- 10+ Queries

Total Project: ~3000+ lines of code
```

---

## 📝 Conclusion

This MERN Calendar Application is a comprehensive project that teaches:

✅ Full-stack web development
✅ Real-world application patterns
✅ Security best practices
✅ Database design
✅ API development
✅ User authentication
✅ Responsive design
✅ Error handling



---

**Created: May 2026**
**Version: 1.0.0**
**License: MIT**

Made by "Nikita Kharola"

---