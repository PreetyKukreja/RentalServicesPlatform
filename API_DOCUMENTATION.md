# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Description:** Create a new user account

**Access:** Public

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890",
  "address": "123 Main St, City, State"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "phone": "+1234567890",
    "address": "123 Main St, City, State"
  }
}
```

---

### Login User
**POST** `/auth/login`

**Description:** Authenticate user and get JWT token

**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "phone": "+1234567890",
    "address": "123 Main St, City, State"
  }
}
```

---

### Get Current User
**GET** `/auth/me`

**Description:** Get currently logged-in user details

**Access:** Private (requires authentication)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "phone": "+1234567890",
    "address": "123 Main St, City, State",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Update User Profile
**PUT** `/auth/updateprofile`

**Description:** Update current user's profile

**Access:** Private

**Request Body:**
```json
{
  "name": "John Updated",
  "email": "johnupdated@example.com",
  "phone": "+1987654321",
  "address": "456 New St, City, State"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Updated",
    "email": "johnupdated@example.com",
    "role": "user",
    "phone": "+1987654321",
    "address": "456 New St, City, State"
  }
}
```

---

## Product Endpoints

### Get All Products
**GET** `/products`

**Description:** Get list of all products with optional filters

**Access:** Public

**Query Parameters:**
- `search` (string): Search by name or description
- `category` (string): Filter by category
- `available` (boolean): Filter by availability
- `sort` (string): Sort results (newest, price-low, price-high)

**Example:**
```
GET /products?search=camera&category=Electronics&sort=price-low
```

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Canon EOS R5 Camera",
      "description": "Professional mirrorless camera",
      "category": "Electronics",
      "price": 50,
      "priceUnit": "day",
      "image": "https://example.com/image.jpg",
      "available": true,
      "location": "New York, NY",
      "owner": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Admin User",
        "email": "admin@rental.com"
      },
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Get Single Product
**GET** `/products/:id`

**Description:** Get detailed information about a specific product

**Access:** Public

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Canon EOS R5 Camera",
    "description": "Professional mirrorless camera with 45MP full-frame sensor",
    "category": "Electronics",
    "price": 50,
    "priceUnit": "day",
    "image": "https://example.com/image.jpg",
    "available": true,
    "location": "New York, NY",
    "owner": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Admin User",
      "email": "admin@rental.com",
      "phone": "+1234567890"
    },
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Create Product
**POST** `/products`

**Description:** Create a new product (admin only)

**Access:** Private (Admin only)

**Request Body:**
```json
{
  "name": "DJI Mavic Air 2 Drone",
  "description": "Advanced drone with 4K camera",
  "category": "Electronics",
  "price": 75,
  "priceUnit": "day",
  "image": "https://example.com/drone.jpg",
  "location": "Los Angeles, CA",
  "available": true
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "DJI Mavic Air 2 Drone",
    "description": "Advanced drone with 4K camera",
    "category": "Electronics",
    "price": 75,
    "priceUnit": "day",
    "image": "https://example.com/drone.jpg",
    "location": "Los Angeles, CA",
    "available": true,
    "owner": "507f1f77bcf86cd799439012",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Update Product
**PUT** `/products/:id`

**Description:** Update an existing product (admin only)

**Access:** Private (Admin only)

**Request Body:**
```json
{
  "price": 80,
  "available": false
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "DJI Mavic Air 2 Drone",
    "description": "Advanced drone with 4K camera",
    "category": "Electronics",
    "price": 80,
    "priceUnit": "day",
    "available": false,
    "updatedAt": "2024-01-02T00:00:00.000Z"
  }
}
```

---

### Delete Product
**DELETE** `/products/:id`

**Description:** Delete a product (admin only)

**Access:** Private (Admin only)

**Response (200):**
```json
{
  "success": true,
  "data": {},
  "message": "Product deleted successfully"
}
```

---

## Booking Endpoints

### Get All Bookings
**GET** `/bookings`

**Description:** Get all bookings (users see their own, admins see all)

**Access:** Private

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439020",
      "product": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Canon EOS R5 Camera",
        "price": 50,
        "priceUnit": "day",
        "image": "https://example.com/image.jpg"
      },
      "user": {
        "_id": "507f1f77bcf86cd799439015",
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+1234567890"
      },
      "startDate": "2024-01-10T00:00:00.000Z",
      "endDate": "2024-01-12T00:00:00.000Z",
      "totalPrice": 100,
      "status": "pending",
      "message": "Need for weekend event",
      "adminNote": "",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Get Single Booking
**GET** `/bookings/:id`

**Description:** Get details of a specific booking

**Access:** Private (owner or admin)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439020",
    "product": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Canon EOS R5 Camera",
      "price": 50,
      "priceUnit": "day",
      "image": "https://example.com/image.jpg",
      "category": "Electronics"
    },
    "user": {
      "_id": "507f1f77bcf86cd799439015",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "address": "123 Main St, City, State"
    },
    "startDate": "2024-01-10T00:00:00.000Z",
    "endDate": "2024-01-12T00:00:00.000Z",
    "totalPrice": 100,
    "status": "approved",
    "message": "Need for weekend event",
    "adminNote": "Approved. Please arrive at 9 AM for pickup.",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-02T00:00:00.000Z"
  }
}
```

---

### Create Booking
**POST** `/bookings`

**Description:** Create a new booking request

**Access:** Private

**Request Body:**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "startDate": "2024-01-10",
  "endDate": "2024-01-12",
  "totalPrice": 100,
  "message": "Need for weekend event"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439020",
    "product": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Canon EOS R5 Camera",
      "price": 50,
      "priceUnit": "day",
      "image": "https://example.com/image.jpg"
    },
    "user": {
      "_id": "507f1f77bcf86cd799439015",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "startDate": "2024-01-10T00:00:00.000Z",
    "endDate": "2024-01-12T00:00:00.000Z",
    "totalPrice": 100,
    "status": "pending",
    "message": "Need for weekend event"
  }
}
```

---

### Update Booking Status
**PUT** `/bookings/:id/status`

**Description:** Update booking status (admin only)

**Access:** Private (Admin only)

**Request Body:**
```json
{
  "status": "approved",
  "adminNote": "Approved. Please arrive at 9 AM for pickup."
}
```

**Allowed Status Values:**
- `pending`
- `approved`
- `rejected`
- `completed`
- `cancelled`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439020",
    "status": "approved",
    "adminNote": "Approved. Please arrive at 9 AM for pickup.",
    "updatedAt": "2024-01-02T00:00:00.000Z"
  }
}
```

---

### Cancel Booking
**PUT** `/bookings/:id/cancel`

**Description:** Cancel a booking (user only, for their own bookings)

**Access:** Private (Booking owner)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439020",
    "status": "cancelled"
  },
  "message": "Booking cancelled successfully"
}
```

---

### Delete Booking
**DELETE** `/bookings/:id`

**Description:** Delete a booking (admin only)

**Access:** Private (Admin only)

**Response (200):**
```json
{
  "success": true,
  "data": {},
  "message": "Booking deleted successfully"
}
```

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "User role 'user' is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server Error"
}
```

---

## Categories

Available product categories:
- Electronics
- Vehicles
- Tools
- Sports Equipment
- Party Supplies
- Furniture
- Other

## Price Units

Available price units:
- hour
- day
- week
- month

## Booking Status Flow

```
pending → approved → completed
    ↓         ↓
rejected  cancelled
```

- **pending**: Initial state when booking is created
- **approved**: Admin approves the booking
- **rejected**: Admin rejects the booking
- **completed**: Booking is fulfilled
- **cancelled**: User cancels the booking
