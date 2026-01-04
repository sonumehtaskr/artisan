# 🚀 Artisan Marketplace Backend - Setup Guide

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (Local or Atlas)
- Git
- Postman (for API testing)

## Step 1: Project Setup

```bash
# Create project directory
mkdir artisan-marketplace
cd artisan-marketplace

# Create backend folder
mkdir backend
cd backend

# Initialize npm
npm init -y

# Install dependencies
npm install express mongoose dotenv cors bcryptjs jsonwebtoken multer cloudinary nodemailer razorpay express-async-handler

# Install dev dependencies
npm install -D nodemon
```

## Step 2: Folder Structure

Create the following folder structure:

```
backend/
├── config/
│   ├── db.js
│   └── cloudinary.js
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   ├── cartController.js
│   ├── orderController.js
│   ├── reviewController.js
│   ├── wishlistController.js
│   ├── categoryController.js
│   ├── artisanController.js
│   ├── userController.js
│   └── uploadController.js
├── middleware/
│   ├── authMiddleware.js
│   ├── errorMiddleware.js
│   └── uploadMiddleware.js
├── models/
│   ├── User.js
│   ├── Artisan.js
│   ├── Product.js
│   ├── Category.js
│   ├── Order.js
│   ├── DeliveryTracking.js
│   ├── Review.js
│   ├── Cart.js
│   ├── Wishlist.js
│   └── Address.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   ├── orderRoutes.js
│   ├── reviewRoutes.js
│   ├── wishlistRoutes.js
│   ├── categoryRoutes.js
│   ├── artisanRoutes.js
│   ├── userRoutes.js
│   └── uploadRoutes.js
├── utils/
│   ├── generateToken.js
│   └── orderNumberGenerator.js
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Step 3: Environment Variables

Create a `.env` file in the backend root:

```env
NODE_ENV=development
PORT=5000

MONGO_URI=mongodb://localhost:27017/artisan-marketplace

JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=30d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_app_password

FRONTEND_URL=http://localhost:5173
```

## Step 4: Update package.json Scripts

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

## Step 5: Create .gitignore

```
node_modules/
.env
.DS_Store
*.log
coverage/
dist/
build/
```

## Step 6: MongoDB Setup

### Option A: Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service:
   ```bash
   # macOS
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   
   # Windows
   # MongoDB runs as a service automatically
   ```

### Option B: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `MONGO_URI` in `.env`:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/artisan-marketplace?retryWrites=true&w=majority
   ```

## Step 7: Cloudinary Setup (Image Upload)

1. Go to [Cloudinary](https://cloudinary.com/)
2. Create a free account
3. From dashboard, get:
   - Cloud Name
   - API Key
   - API Secret
4. Update `.env` with these values

## Step 8: Razorpay Setup (Optional - for payments)

1. Go to [Razorpay](https://razorpay.com/)
2. Create account
3. Get Test API Keys from dashboard
4. Update `.env` with Key ID and Secret

## Step 9: Run the Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

## Step 10: Test API Endpoints

Use Postman or any API client to test:

### 1. Health Check
```
GET http://localhost:5000/api/health
```

### 2. Register User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "email": "customer@example.com",
  "password": "password123",
  "fullName": "John Doe",
  "phone": "9876543210",
  "role": "customer"
}
```

### 3. Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "customer@example.com",
  "password": "password123"
}
```

Copy the `token` from response for authenticated requests.

### 4. Get Current User
```
GET http://localhost:5000/api/auth/me
Authorization: Bearer YOUR_TOKEN_HERE
```

## API Endpoints Overview

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Artisan only)
- `PUT /api/products/:id` - Update product (Artisan only)
- `DELETE /api/products/:id` - Delete product (Artisan only)
- `GET /api/products/featured` - Get featured products

### Cart
- `GET /api/cart` - Get user cart (Protected)
- `POST /api/cart` - Add to cart (Protected)
- `PUT /api/cart/:productId` - Update cart item (Protected)
- `DELETE /api/cart/:productId` - Remove from cart (Protected)
- `DELETE /api/cart` - Clear cart (Protected)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get single order (Protected)
- `PUT /api/orders/:id` - Update order status (Artisan/Admin)
- `GET /api/orders/artisan` - Get artisan orders (Artisan only)

### Reviews
- `GET /api/reviews/:productId` - Get product reviews
- `POST /api/reviews/:productId` - Create review (Protected)
- `PUT /api/reviews/:id` - Update review (Protected)
- `DELETE /api/reviews/:id` - Delete review (Protected)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (Admin only)
- `PUT /api/categories/:id` - Update category (Admin only)
- `DELETE /api/categories/:id` - Delete category (Admin only)

### Artisans
- `GET /api/artisans` - Get all artisans
- `GET /api/artisans/:id` - Get single artisan
- `GET /api/artisans/:id/products` - Get artisan products
- `PUT /api/artisans/profile` - Update artisan profile (Artisan only)

### Wishlist
- `GET /api/wishlist` - Get wishlist (Protected)
- `POST /api/wishlist` - Add to wishlist (Protected)
- `DELETE /api/wishlist/:productId` - Remove from wishlist (Protected)

### User
- `PUT /api/users/profile` - Update profile (Protected)
- `PUT /api/users/change-password` - Change password (Protected)
- `GET /api/users/addresses` - Get addresses (Protected)
- `POST /api/users/addresses` - Add address (Protected)
- `PUT /api/users/addresses/:id` - Update address (Protected)
- `DELETE /api/users/addresses/:id` - Delete address (Protected)

### Upload
- `POST /api/upload/single` - Upload single image (Protected)
- `POST /api/upload/multiple` - Upload multiple images (Protected)

## Common Issues & Solutions

### 1. MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running locally or check Atlas connection string

### 2. JWT Token Error
```
Error: jwt malformed
```
**Solution**: Make sure you're sending the token in the format: `Bearer YOUR_TOKEN`

### 3. Multer/Upload Error
```
Error: LIMIT_FILE_SIZE
```
**Solution**: File is too large (max 5MB). Compress the image or adjust limit in uploadMiddleware.js

### 4. CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution**: Add your frontend URL to CORS whitelist in server.js

## Next Steps

1. ✅ Backend is now set up and running
2. 📱 Move to Frontend development
3. 🎨 Create React components
4. 🔗 Connect frontend to backend APIs
5. 🚀 Deploy to production

## Deployment Options

- **Backend**: Render, Railway, Heroku, DigitalOcean
- **Database**: MongoDB Atlas
- **Images**: Cloudinary (already configured)

Good luck with your hackathon! 🎉