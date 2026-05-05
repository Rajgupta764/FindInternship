# 🎓 FindInternship - Complete Internship Portal

A full-stack MERN application designed to connect students with internship opportunities and help companies post and manage internships. The platform provides a seamless experience for students to discover, apply for, and track internship applications, while admins can efficiently manage internship listings.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [How to Use](#how-to-use)
- [Database Schema](#database-schema)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Project Overview

**FindInternship** is a modern internship discovery and management platform built to streamline the internship application process. Students can explore internship opportunities, view detailed information, and apply directly. Admins can post, edit, and manage internship listings with flexible field requirements.

### Key Objectives:
- ✅ Simplify internship discovery for students
- ✅ Provide flexible internship posting for companies
- ✅ Track applications and manage internships efficiently
- ✅ Support premium subscriptions for extended features
- ✅ Integrate payment processing (Razorpay)

---

## ✨ Features

### For Students:
- 🔐 **User Registration & Authentication** - Secure signup with email verification
- 🔍 **Discover Internships** - Browse internships with filters (domain, location, type)
- 📄 **View Details** - Complete internship information including requirements, stipend, and company details
- ✅ **Apply for Internships** - One-click application with redirect to company links
- 📊 **Dashboard** - Track all applications and their status
- 💳 **Premium Subscription** - Subscribe for additional features (Razorpay integration)
- 🔒 **Protected Routes** - Secure pages requiring authentication

### For Admins:
- 🏢 **Post Internships** - Create new internship listings with flexible fields
- ✏️ **Edit Internships** - Update existing internship details
- 🗑️ **Delete Internships** - Remove outdated listings
- 👥 **View Users** - Manage user accounts and roles
- 🔑 **Admin Panel** - Dedicated admin dashboard for management
- 🛡️ **Role-Based Access** - Secure admin-only operations

### General:
- 🎨 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- 🌐 **Modern UI/UX** - Clean, intuitive interface with professional styling
- ⚡ **Fast Performance** - Optimized frontend with Vite bundler
- 🔄 **Real-time Data** - Instant updates from MongoDB

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose | Version |
|-----------|---------|---------|
| **React** | UI library for building components | 18+ |
| **Vite** | Fast build tool and dev server | 8.0+ |
| **React Router v6** | Client-side routing | 6+ |
| **Axios** | HTTP client for API requests | Latest |
| **CSS3** | Styling and responsive design | - |
| **Context API** | Global state management (auth) | - |

**Key React Features Used:**
- Functional components with hooks (useState, useEffect, useContext)
- Context API for authentication state
- Protected routes with custom wrappers (PrivateRoute, AdminRoute)
- Form handling and validation

### Backend
| Technology | Purpose | Version |
|-----------|---------|---------|
| **Node.js** | JavaScript runtime | 14+ |
| **Express** | Web framework | 5.2.1 |
| **MongoDB** | NoSQL database | - |
| **Mongoose** | ODM for MongoDB | 9.6.1 |
| **JWT (jsonwebtoken)** | Token-based authentication | 9.0.3 |
| **bcryptjs** | Password hashing | 3.0.3 |
| **Razorpay** | Payment processing | 2.9.6 |
| **CORS** | Cross-origin resource sharing | 2.8.6 |
| **dotenv** | Environment variable management | 17.4.2 |

**Key Backend Features:**
- RESTful API architecture
- JWT authentication with 7-day expiration
- Password hashing with bcryptjs (10 salt rounds)
- Role-based access control (RBAC)
- Input validation and error handling
- MongoDB Atlas integration

### Database
- **MongoDB Atlas** - Cloud-hosted MongoDB for data persistence
- **Collections**: Users, Internships, Applications
- **URI**: `mongodb+srv://username:password@cluster.mongodb.net/Findinternship`

---

## 📁 Project Structure

```
Internship-portal/
│
├── frontend/                          # React application
│   ├── src/
│   │   ├── pages/                    # Page components
│   │   │   ├── Home.jsx              # Landing page with hero and listings
│   │   │   ├── Login.jsx             # User login page
│   │   │   ├── Register.jsx          # User registration page
│   │   │   ├── Dashboard.jsx         # User applications dashboard
│   │   │   ├── InternshipDetails.jsx # Single internship details view
│   │   │   ├── AdminPanel.jsx        # Admin internship management
│   │   │   └── Subscription.jsx      # Razorpay payment page
│   │   │
│   │   ├── components/               # Reusable components
│   │   │   ├── Navbar.jsx            # Navigation bar
│   │   │   ├── PrivateRoute.jsx      # Protected route wrapper
│   │   │   ├── AdminRoute.jsx        # Admin-only route wrapper
│   │   │   ├── InternshipCard.jsx    # Internship listing card
│   │   │   └── Footer.jsx            # Footer component
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx       # Global auth state management
│   │   │
│   │   ├── App.jsx                   # Root component with routing
│   │   ├── App.css                   # Global styles
│   │   ├── index.css                 # Base styles
│   │   └── main.jsx                  # React entry point
│   │
│   ├── package.json                  # Dependencies and scripts
│   └── vite.config.js                # Vite configuration
│
├── backend/                           # Express server
│   ├── models/                       # Mongoose schemas
│   │   ├── User.js                   # User schema (auth, roles, subscription)
│   │   ├── Internship.js             # Internship schema
│   │   └── Application.js            # Application tracking schema
│   │
│   ├── routes/                       # API endpoints
│   │   ├── auth.js                   # /api/auth (register, login, logout)
│   │   ├── internships.js            # /api/internships (browse, apply)
│   │   ├── admin.js                  # /api/admin (CRUD operations)
│   │   ├── applications.js           # /api/applications (user applications)
│   │   └── payment.js                # /api/payments (Razorpay integration)
│   │
│   ├── middleware/
│   │   └── auth.js                   # JWT verification & role checking
│   │
│   ├── server.js                     # Express server setup
│   ├── .env                          # Environment variables
│   └── package.json                  # Dependencies and scripts
│
└── README.md                          # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14+) and npm installed
- **MongoDB Atlas** account (cloud database)
- **Git** for version control
- **Razorpay** account for payment testing (optional)

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/internship-portal.git
cd internship-portal
```

### Step 2: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file with your configuration
# See Environment Variables section below

# Start the server
node server.js
# Server will run on https://findinternship-eq1.onrender.com
```

### Step 3: Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
# App will open at http://localhost:5174
```

### Step 4: Create Admin User

Make a POST request to set up the first admin:

```bash
curl -X POST https://findinternship-eq1.onrender.com/api/admin/setup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "SecurePassword123"
  }'
```

Or use Postman/VS Code REST Client to send the request.

---

## 🔐 Environment Variables

Create a `.env` file in the `backend` folder:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/Findinternship

# JWT Configuration
JWT_SECRET=your_secret_key_here (e.g., a8f9c2d3e4b5f6g7h8i9j0k1l2m3n4o5p6q7r8s9)

# Server Port
PORT=5000

# Razorpay (Payment Gateway)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

**How to get MongoDB URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get your connection string from "Connect" → "Application"

**How to get Razorpay Keys:**
1. Sign up at [Razorpay](https://razorpay.com/)
2. Go to Settings → API Keys
3. Copy your Key ID and Key Secret

---

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| POST | `/register` | Register new user | ❌ |
| POST | `/login` | Login user | ❌ |
| GET | `/me` | Get current user | ✅ |

**Register Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

---

### Internship Routes (`/api/internships`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| GET | `/` | Get all internships | ❌ |
| GET | `/:id` | Get specific internship | ❌ |
| POST | `/:id/apply` | Apply for internship | ✅ |

---

### Admin Routes (`/api/admin`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| POST | `/setup` | Create first admin | ❌ |
| POST | `/internships` | Post new internship | ✅ Admin |
| PUT | `/internships/:id` | Update internship | ✅ Admin |
| DELETE | `/internships/:id` | Delete internship | ✅ Admin |
| GET | `/users` | Get all users | ✅ Admin |

---

### Applications Routes (`/api/applications`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| GET | `/` | Get user's applications | ✅ |
| POST | `/` | Create application | ✅ |

---

### Payment Routes (`/api/payments`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---|
| POST | `/create-order` | Create Razorpay order | ✅ |
| POST | `/verify` | Verify payment | ✅ |

---

## 🎨 Design System

### Color Palette
- **Lilac** `#dcbbfc` - Hero section, gradients
- **Teal** `#14a89c` - Buttons, CTAs
- **Yellow-Orange** `#f5c469` - Accents, borders
- **Dark Purple** `#4b3668` - Headings, text
- **Off-white** `#f8f9fa` - Page backgrounds

### Typography
- **Headings**: Inter 700 (24px for main, 20px for subheadings)
- **Body**: Inter 400-500 (14px)
- **Branding**: Lobster 400 (24px for logo)

### Responsive Breakpoints
- Mobile: 320px - 767px
- Tablet: 768px - 1024px
- Desktop: 1025px+

---

## 💻 How to Use

### For Students

1. **Register Account**
   - Go to `/register`
   - Enter name, email, and password
   - Account created, automatically logged in

2. **Browse Internships**
   - View all internships on home page
   - See key details: stipend, duration, work mode

3. **View Internship Details**
   - Click "View details" on any card
   - See full information: domain, requirements, description
   - View application link or instructions

4. **Apply for Internship**
   - Click "Apply Now" button
   - Redirects to company's application link in new tab
   - Application tracked in dashboard

5. **Track Applications**
   - Go to Dashboard (authenticated users only)
   - See all applications with status
   - View application history

6. **Subscribe (Optional)**
   - Go to `/subscription`
   - Complete payment via Razorpay
   - Unlock premium features

---

### For Admins

1. **Create Admin Account**
   - Use `/api/admin/setup` endpoint (first time only)
   - Provide name, email, password

2. **Login as Admin**
   - Use `/login` with admin credentials
   - Admin link appears in navbar

3. **Post Internship**
   - Go to `/admin`
   - Fill in internship details:
     - ✅ Required: Title, Company, Domain, Location, Stipend, Duration
     - ✅ Optional: Description, Requirements, Work Modes, Apply Link
   - Click "Post Internship"
   - Internship visible to all students

4. **Manage Internships**
   - View all posted internships
   - Click "Edit" to update details
   - Click "Delete" to remove (with confirmation)
   - Changes reflect immediately

5. **View Users**
   - Access `/api/admin/users` endpoint
   - See all registered students and employers

---

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique, lowercase),
  password: String (hashed),
  role: String (enum: 'student', 'employer', 'admin'),
  isAdmin: Boolean,
  subscription: {
    isActive: Boolean,
    expiresAt: Date,
    paymentId: String
  },
  createdAt: Date
}
```

### Internship Model
```javascript
{
  title: String (required),
  company: String (required),
  domain: String (required),
  location: String (required),
  description: String (optional),
  stipend: String (required),
  requirements: String (optional),
  duration: String (required),
  modes: [String] (Remote, Hybrid, Onsite),
  applyLink: String (optional),
  postedBy: ObjectId (ref: User),
  createdAt: Date
}
```

### Application Model
```javascript
{
  student: ObjectId (ref: User, required),
  internship: ObjectId (ref: Internship, required),
  status: String (enum: 'pending', 'accepted', 'rejected'),
  resumeLink: String,
  coverLetter: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔒 Security Features

- ✅ **Password Hashing** - bcryptjs (10 salt rounds)
- ✅ **JWT Authentication** - 7-day token expiration
- ✅ **Protected Routes** - PrivateRoute & AdminRoute wrappers
- ✅ **Role-Based Access Control** - Admin-only endpoints
- ✅ **Input Validation** - All endpoints validate required fields
- ✅ **CORS Protection** - Cross-origin requests secured
- ✅ **Environment Variables** - Sensitive data protected

---

## 📦 Dependencies

### Frontend
- react (18+)
- vite (8+)
- react-router-dom (6+)
- axios (latest)

### Backend
- express (5.2.1)
- mongoose (9.6.1)
- jsonwebtoken (9.0.3)
- bcryptjs (3.0.3)
- razorpay (2.9.6)
- cors (2.8.6)
- dotenv (17.4.2)

Install all dependencies with:
```bash
cd frontend && npm install
cd ../backend && npm install
```

---

## 🚀 Future Enhancements

- [ ] Email notifications for application updates
- [ ] Resume upload and management
- [ ] Advanced search and filtering
- [ ] Company profiles and ratings
- [ ] Video interview integration
- [ ] Notifications dashboard
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard for admins
- [ ] AI-powered internship recommendations
- [ ] Social login (Google, LinkedIn)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add YourFeature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 📧 Support

For questions or issues, please:
- Create an issue on GitHub
- Email: support@findinternship.com
- Visit: www.findinternship.com

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourgithub](https://github.com/yourgithub)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- MongoDB Atlas for cloud database hosting
- Razorpay for payment processing
- React and Express communities
- All contributors and testers

---

**Made with ❤️ by the FindInternship Team**

Last Updated: May 5, 2026
