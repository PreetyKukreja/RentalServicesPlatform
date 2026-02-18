# Complete Project Structure

```
rental-services-platform/
│
├── backend/                          # Backend (Node.js/Express)
│   ├── config/                       # Configuration files
│   │   └── db.js                     # MongoDB connection configuration
│   │
│   ├── controllers/                  # Route controllers (MVC)
│   │   ├── authController.js         # Authentication logic (register, login, getMe, updateProfile)
│   │   ├── productController.js      # Product CRUD operations
│   │   └── bookingController.js      # Booking management logic
│   │
│   ├── middleware/                   # Custom middleware
│   │   ├── auth.js                   # JWT authentication & authorization
│   │   └── error.js                  # Global error handling
│   │
│   ├── models/                       # Mongoose models (MVC)
│   │   ├── User.js                   # User schema (name, email, password, role)
│   │   ├── Product.js                # Product schema (name, price, category, etc.)
│   │   └── Booking.js                # Booking schema (user, product, dates, status)
│   │
│   ├── routes/                       # API routes (MVC)
│   │   ├── authRoutes.js             # Auth endpoints (/register, /login, /me)
│   │   ├── productRoutes.js          # Product endpoints (CRUD)
│   │   └── bookingRoutes.js          # Booking endpoints (CRUD + status update)
│   │
│   ├── seeds/                        # Database seeding
│   │   └── seedData.js               # Sample data (users, products)
│   │
│   ├── .env.example                  # Environment variables template
│   ├── .gitignore                    # Git ignore rules
│   ├── package.json                  # Backend dependencies
│   └── server.js                     # Express app entry point
│
├── frontend/                         # Frontend (React)
│   ├── public/                       # Public assets
│   │   └── index.html                # HTML template
│   │
│   ├── src/                          # Source files
│   │   ├── components/               # Reusable components
│   │   │   ├── Navbar.js             # Navigation bar with auth state
│   │   │   ├── PrivateRoute.js       # Protected route wrapper
│   │   │   └── ProductCard.js        # Product display card
│   │   │
│   │   ├── context/                  # React Context
│   │   │   └── AuthContext.js        # Authentication state management
│   │   │
│   │   ├── pages/                    # Page components
│   │   │   ├── admin/                # Admin pages
│   │   │   │   ├── AdminProducts.js  # Product management (CRUD)
│   │   │   │   └── AdminBookings.js  # Booking management (approve/reject)
│   │   │   │
│   │   │   ├── Home.js               # Product listing with filters
│   │   │   ├── Login.js              # Login page
│   │   │   ├── Register.js           # Registration page
│   │   │   ├── ProductDetail.js      # Product details + booking form
│   │   │   └── MyBookings.js         # User's bookings list
│   │   │
│   │   ├── utils/                    # Utility functions
│   │   │   └── api.js                # Axios instance with interceptors
│   │   │
│   │   ├── App.js                    # Main app component with routing
│   │   ├── index.css                 # Tailwind CSS imports
│   │   └── index.js                  # React entry point
│   │
│   ├── .env.example                  # Frontend environment template
│   ├── .gitignore                    # Git ignore rules
│   ├── package.json                  # Frontend dependencies
│   ├── postcss.config.js             # PostCSS configuration
│   └── tailwind.config.js            # Tailwind CSS configuration
│
├── API_DOCUMENTATION.md              # Complete API reference
├── DEPLOYMENT.md                     # Deployment guide (Render + Vercel)
└── README.md                         # Project overview and setup
```

## File Descriptions

### Backend Files

#### Configuration
- **config/db.js**: MongoDB connection setup using Mongoose

#### Controllers (Business Logic)
- **authController.js**: 
  - `register()` - Create new user account
  - `login()` - Authenticate user and return JWT
  - `getMe()` - Get current user details
  - `updateProfile()` - Update user information

- **productController.js**:
  - `getProducts()` - List all products with filters
  - `getProduct()` - Get single product details
  - `createProduct()` - Add new product (admin)
  - `updateProduct()` - Edit product (admin)
  - `deleteProduct()` - Remove product (admin)

- **bookingController.js**:
  - `getBookings()` - List bookings (filtered by role)
  - `getBooking()` - Get single booking details
  - `createBooking()` - Create new booking
  - `updateBookingStatus()` - Approve/reject/complete (admin)
  - `cancelBooking()` - User cancels booking
  - `deleteBooking()` - Remove booking (admin)

#### Middleware
- **auth.js**:
  - `protect()` - Verify JWT token
  - `authorize()` - Check user role

- **error.js**:
  - Global error handler
  - Mongoose error formatting

#### Models (Database Schemas)
- **User.js**:
  - Fields: name, email, password, role, phone, address
  - Methods: password hashing, password comparison

- **Product.js**:
  - Fields: name, description, category, price, priceUnit, image, available, location, owner
  - Relations: References User model

- **Booking.js**:
  - Fields: product, user, startDate, endDate, totalPrice, status, message, adminNote
  - Relations: References Product and User models

#### Routes
- **authRoutes.js**: Maps auth endpoints to controllers
- **productRoutes.js**: Maps product endpoints to controllers
- **bookingRoutes.js**: Maps booking endpoints to controllers

#### Seeds
- **seedData.js**: Sample data for testing
  - 3 users (1 admin, 2 regular)
  - 8 products across different categories

#### Entry Point
- **server.js**:
  - Express app setup
  - Middleware configuration
  - Route mounting
  - Error handling
  - Database connection

### Frontend Files

#### Components
- **Navbar.js**: 
  - Navigation menu
  - User authentication state
  - Role-based menu items
  - Logout functionality

- **PrivateRoute.js**:
  - Route protection wrapper
  - Redirects unauthenticated users
  - Admin-only route support

- **ProductCard.js**:
  - Product display card
  - Image, name, price, category
  - Availability status
  - View details link

#### Context
- **AuthContext.js**:
  - User state management
  - Login/logout functions
  - Registration handler
  - Token persistence

#### Pages - Public
- **Home.js**:
  - Product grid with cards
  - Search functionality
  - Category filter
  - Sort options

- **Login.js**:
  - Login form
  - Demo credentials display
  - Error handling

- **Register.js**:
  - Registration form
  - Password confirmation
  - Form validation

- **ProductDetail.js**:
  - Product information display
  - Booking form
  - Date selection
  - Price calculation

#### Pages - Protected
- **MyBookings.js**:
  - User's booking list
  - Status display
  - Cancel functionality
  - Admin notes display

#### Pages - Admin
- **AdminProducts.js**:
  - Products table
  - Add/Edit modal
  - Delete confirmation
  - Availability toggle

- **AdminBookings.js**:
  - All bookings table
  - Approve/Reject actions
  - Status update modal
  - Admin notes

#### Utilities
- **api.js**:
  - Axios instance
  - Request interceptor (adds JWT)
  - Base URL configuration

#### Entry Points
- **App.js**:
  - Route configuration
  - AuthProvider wrapper
  - Page components

- **index.js**:
  - React DOM rendering
  - App component mounting

#### Styling
- **index.css**:
  - Tailwind directives
  - Custom scrollbar
  - Animations

- **tailwind.config.js**:
  - Theme customization
  - Color palette
  - Content paths

## Data Flow

### Authentication Flow
```
User → Login Form → AuthContext.login() → 
API /auth/login → JWT Token → 
localStorage → axios interceptor → 
Protected Routes
```

### Product Browsing Flow
```
User → Home Page → useEffect() → 
API /products → Products State → 
ProductCard Components → View Details →
ProductDetail Page
```

### Booking Flow
```
User → Product Detail → Booking Form → 
API /bookings (POST) → Database → 
My Bookings Page → Status Updates (Admin)
```

### Admin Product Management
```
Admin → Admin Products → Create/Edit Modal →
API /products (POST/PUT/DELETE) → Database →
Refresh Products List
```

### Admin Booking Management
```
Admin → Admin Bookings → Status Update Modal →
API /bookings/:id/status (PUT) → Database →
Refresh Bookings List
```

## Technology Versions

### Backend
- Node.js: v14+
- Express: v4.18.2
- Mongoose: v8.0.3
- bcryptjs: v2.4.3
- jsonwebtoken: v9.0.2
- dotenv: v16.3.1
- cors: v2.8.5

### Frontend
- React: v18.2.0
- React Router DOM: v6.20.1
- Axios: v1.6.2
- Tailwind CSS: v3.3.6
- PostCSS: v8.4.32
- Autoprefixer: v10.4.16

## Environment Requirements

### Development
- Node.js v14 or higher
- MongoDB running locally or Atlas
- Port 5000 (backend)
- Port 3000 (frontend)

### Production
- Node.js runtime (Render/Railway/Heroku)
- MongoDB Atlas cluster
- Static hosting (Vercel/Netlify)
- HTTPS enabled

## Key Features by File

### Security Features
- **backend/middleware/auth.js**: JWT verification
- **backend/models/User.js**: Password hashing
- **backend/server.js**: CORS configuration
- **frontend/src/utils/api.js**: Token injection

### Search & Filter
- **frontend/src/pages/Home.js**: Search, category, sort
- **backend/controllers/productController.js**: Query building

### Booking System
- **frontend/src/pages/ProductDetail.js**: Date selection, price calc
- **backend/controllers/bookingController.js**: Validation, creation

### Admin Panel
- **frontend/src/pages/admin/AdminProducts.js**: Full CRUD
- **frontend/src/pages/admin/AdminBookings.js**: Status management

### User Experience
- **frontend/src/components/Navbar.js**: Dynamic navigation
- **frontend/src/context/AuthContext.js**: Seamless auth state
- **frontend/src/components/PrivateRoute.js**: Access control

## Database Collections

### users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, indexed),
  password: String (hashed),
  role: String (enum: ['user', 'admin']),
  phone: String,
  address: String,
  createdAt: Date,
  updatedAt: Date
}
```

### products
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  category: String (enum),
  price: Number,
  priceUnit: String (enum: ['hour', 'day', 'week', 'month']),
  image: String (URL),
  available: Boolean,
  location: String,
  owner: ObjectId (ref: 'User'),
  createdAt: Date,
  updatedAt: Date
}
```

### bookings
```javascript
{
  _id: ObjectId,
  product: ObjectId (ref: 'Product'),
  user: ObjectId (ref: 'User'),
  startDate: Date,
  endDate: Date,
  totalPrice: Number,
  status: String (enum: ['pending', 'approved', 'rejected', 'completed', 'cancelled']),
  message: String,
  adminNote: String,
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints Summary

### Authentication (Public)
- POST /api/auth/register
- POST /api/auth/login

### Authentication (Protected)
- GET /api/auth/me
- PUT /api/auth/updateprofile

### Products (Public)
- GET /api/products
- GET /api/products/:id

### Products (Admin Only)
- POST /api/products
- PUT /api/products/:id
- DELETE /api/products/:id

### Bookings (Protected)
- GET /api/bookings
- GET /api/bookings/:id
- POST /api/bookings
- PUT /api/bookings/:id/cancel

### Bookings (Admin Only)
- PUT /api/bookings/:id/status
- DELETE /api/bookings/:id
