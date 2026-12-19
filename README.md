# Inventory Management System

A MERN Stack based Inventory and Order Management System with JWT Authentication and Role-Based Access Control.

## Features

### Admin Panel
- Admin login using JWT authentication.
- Add new products with name, price and stock.
- View all available products.
- View all customer orders.
- Cancel placed orders.
- Automatically restore product stock when an order is cancelled.

### User Panel
- User registration and login.
- View available products.
- Search products by name.
- View product prices and available stock.
- Place orders with quantity validation.
- View personal order history.
- Users can only access their own orders.

### Backend Features
- RESTful APIs using Node.js and Express.js.
- MongoDB database integration using Mongoose.
- JWT-based authentication.
- Role-based authorization (Admin and User).
- Password hashing using bcryptjs.
- Input validation and error handling.
- Automatic stock deduction when placing orders.
- Stock restoration when an order is cancelled.

## Technologies Used

- React.js
- Tailwind CSS
- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios
- React Router DOM
- JSON Web Token (JWT)
- bcryptjs

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/thehimanshubarot/Inventory-Management-System.git

cd Inventory-Management-System
```

### 2. Backend Setup

Open the Backend directory:
cd Backend
npm install

Create a `.env` file using the provided `.env.example` and configure your MongoDB connection and JWT settings.

### 3. Create Admin Account

Before starting the application, run the admin seed file:

node seedAdmin.js


This will create the default admin account in MongoDB if it does not already exist.

### 4. Start Backend Server

npm run dev

### 5. Frontend Setup

Open a new terminal and navigate to the frontend directory:

cd Frontend/adminUserSide
npm install
npm run dev

The frontend will start using the Vite development server.

## Authentication and Authorization

The application has two roles:

**Admin**
- Can manage products.
- Can view all customer orders.
- Can cancel placed orders.

**User**
- Can browse available products.
- Can place orders.
- Can view only their own orders.
- Cannot cancel orders.

## Environment Configuration

Refer to `.env.example` for the required environment variables.

## Incomplete Features

No known incomplete core features.

## Author

Himanshu Barot
