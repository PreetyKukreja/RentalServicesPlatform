# Quick Start Guide - Rental Services Platform

Get your rental services platform up and running in 5 minutes!

## 📋 Prerequisites

Make sure you have installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (local) OR [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (cloud)
- [Git](https://git-scm.com/)

## 🚀 Quick Setup (Local Development)

### Step 1: Extract & Navigate
```bash
# Extract the project folder
# Navigate to the project directory
cd rental-services-platform
```

### Step 2: Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your settings (use any text editor)
# For local MongoDB:
# MONGO_URI=mongodb://localhost:27017/rental-services

# Seed the database with sample data
npm run seed

# Start the backend server
npm run dev
```

Backend should now be running at `http://localhost:5000`

### Step 3: Frontend Setup (New Terminal)
```bash
# Navigate to frontend (from project root)
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start the frontend
npm start
```

Frontend should automatically open at `http://localhost:3000`

## 🎉 You're Ready!

### Default Login Credentials

**Admin Account:**
- Email: `admin@rental.com`
- Password: `admin123`

**User Account:**
- Email: `john@example.com`
- Password: `john123`

## 🧪 Test the Features

1. **Browse Products** - View products on home page
2. **Login** - Use default credentials
3. **Book a Product** - Click on any product → Fill booking form
4. **Admin Panel** (login as admin):
   - Manage Products: `/admin/products`
   - Manage Bookings: `/admin/bookings`

## 📁 Important Files

### Backend
- `backend/.env` - Environment configuration
- `backend/server.js` - Main server file
- `backend/seeds/seedData.js` - Sample data

### Frontend
- `frontend/.env` - API URL configuration
- `frontend/src/App.js` - Main app component

## 🔧 Common Issues

### Port Already in Use
```bash
# Change PORT in backend/.env to 5001 or any available port
PORT=5001
```

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
# For Windows: Check Services
# For Mac/Linux: 
mongod --version  # Verify installation
sudo systemctl start mongod  # Start MongoDB
```

### Can't Connect to Backend
```bash
# Verify backend is running on port 5000
# Check frontend/.env has correct API URL
REACT_APP_API_URL=http://localhost:5000/api
```

## 📚 Next Steps

1. Read `README.md` for complete documentation
2. Check `API_DOCUMENTATION.md` for API details
3. See `DEPLOYMENT.md` for production deployment
4. Review `PROJECT_STRUCTURE.md` for code organization

## 🛠️ Development Commands

### Backend
```bash
npm run dev      # Development with auto-reload
npm start        # Production mode
npm run seed     # Seed database
npm run seed -d  # Clear database
```

### Frontend
```bash
npm start        # Development server
npm run build    # Production build
npm test         # Run tests
```

## 📞 Need Help?

- Check the full README.md
- Review error messages in terminal
- Ensure all environment variables are set correctly
- Verify MongoDB is running

## 🎯 Key Features to Explore

### As User:
- ✅ Register new account
- ✅ Browse and search products
- ✅ Filter by category
- ✅ Book products with date range
- ✅ View your bookings
- ✅ Cancel bookings

### As Admin:
- ✅ Add/Edit/Delete products
- ✅ Approve/Reject bookings
- ✅ Update booking status
- ✅ Add admin notes
- ✅ Manage all bookings

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Backend Root:** http://localhost:5000

## 📊 Sample Data Included

After running `npm run seed`:
- 3 Users (1 admin, 2 regular users)
- 8 Products across different categories
- Categories: Electronics, Vehicles, Tools, Sports Equipment, Party Supplies, Furniture

---

**Happy Coding! 🚀**

Built with the MERN Stack (MongoDB, Express, React, Node.js)
