# Rental Services Web Platform

A full-stack MERN application for managing rental services with user authentication, role-based access control, and a complete booking system.

## 🚀 Features

### Authentication & Authorization
- User registration and login with JWT
- Role-based access control (User & Admin)
- Protected routes on both frontend and backend
- Password hashing with bcrypt

### User Features
- Browse available rental products
- Search and filter products by category
- View detailed product information
- Book products with date selection
- View and manage personal bookings
- Cancel pending/approved bookings

### Admin Features
- Complete CRUD operations for products
- Manage all bookings (approve/reject/complete)
- Add admin notes to bookings
- Toggle product availability
- Delete products and bookings

### Technical Features
- RESTful API architecture
- MVC folder structure
- Responsive UI with Tailwind CSS
- Real-time price calculation
- Error handling middleware
- Form validation
- Clean and intuitive interface

## 📁 Project Structure

```
rental-services-platform/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   └── bookingController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── error.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── bookingRoutes.js
│   ├── seeds/
│   │   └── seedData.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PrivateRoute.js
│   │   │   └── ProductCard.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   │   ├── AdminProducts.js
│   │   │   │   └── AdminBookings.js
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── ProductDetail.js
│   │   │   └── MyBookings.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── postcss.config.js
│   └── tailwind.config.js
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt
- **Environment Variables:** dotenv
- **CORS:** cors

### Frontend
- **Library:** React.js (v18)
- **Routing:** React Router DOM (v6)
- **State Management:** Context API
- **HTTP Client:** Axios
- **Styling:** Tailwind CSS
- **Build Tool:** Create React App

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:3000
```

5. Seed the database (optional):
```bash
npm run seed
```

6. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🔐 Default Credentials

After seeding the database, you can use these credentials:

**Admin Account:**
- Email: `admin@rental.com`
- Password: `admin123`

**User Account:**
- Email: `john@example.com`
- Password: `john123`

## 📡 API Endpoints

### Authentication Routes
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login user
GET    /api/auth/me            - Get current user (Protected)
PUT    /api/auth/updateprofile - Update user profile (Protected)
```

### Product Routes
```
GET    /api/products           - Get all products (Public)
GET    /api/products/:id       - Get single product (Public)
POST   /api/products           - Create product (Admin only)
PUT    /api/products/:id       - Update product (Admin only)
DELETE /api/products/:id       - Delete product (Admin only)
```

### Booking Routes
```
GET    /api/bookings           - Get bookings (Protected)
GET    /api/bookings/:id       - Get single booking (Protected)
POST   /api/bookings           - Create booking (Protected)
PUT    /api/bookings/:id/status - Update booking status (Admin only)
PUT    /api/bookings/:id/cancel - Cancel booking (User only)
DELETE /api/bookings/:id       - Delete booking (Admin only)
```

## 🚀 Deployment

### Backend Deployment (Render)

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Configure build settings:
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
4. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CLIENT_URL`
   - `NODE_ENV=production`
5. Deploy

### Frontend Deployment (Vercel)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Navigate to frontend directory:
```bash
cd frontend
```

3. Deploy:
```bash
vercel
```

4. Set environment variable:
   - `REACT_APP_API_URL=your_backend_url`

### Alternative: Frontend on Netlify

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `build` folder to Netlify
3. Add environment variable:
   - `REACT_APP_API_URL=your_backend_url`

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/rental-services
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📝 Features Breakdown

### Search & Filter
- Search products by name or description
- Filter by category
- Sort by price (low to high, high to low)
- Sort by newest

### Booking System
- Date range selection
- Automatic price calculation based on duration
- Real-time validation
- Status tracking (pending, approved, rejected, completed, cancelled)

### Admin Dashboard
- Product management with image upload
- Booking approval workflow
- Admin notes for communication
- Delete functionality with confirmation

## 🎨 UI/UX Features

- Fully responsive design
- Loading states
- Error handling with user feedback
- Success notifications
- Confirmation dialogs
- Clean and modern interface
- Intuitive navigation
- Status badges with color coding

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Protected API routes
- Role-based authorization
- Input validation
- Error handling middleware
- CORS configuration

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access if using MongoDB Atlas

### CORS Errors
- Verify CLIENT_URL in backend .env matches frontend URL
- Check CORS configuration in server.js

### Authentication Issues
- Clear localStorage
- Check JWT_SECRET is set
- Verify token is being sent in headers

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Built with ❤️ using MERN Stack**
