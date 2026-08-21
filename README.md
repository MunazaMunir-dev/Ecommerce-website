# React + Vite

# 🛍️ ShopEase — Full-Stack E-Commerce Website

ShopEase is a modern, responsive **full-stack e-commerce platform** built with React, Node.js, Express, MongoDB, and Tailwind CSS.

The project provides a complete shopping experience with authentication, product browsing, cart and wishlist management, order tracking, reviews, admin management, notifications, and online payment integration.

## ✨ Live Demo

🔗 **Live Website:** Add your Vercel deployment link here

🔗 **GitHub Repository:** https://github.com/MunazaMunir-dev/Ecommerce-website

---

## 🚀 Features

### 👤 User Features

* User registration and login
* JWT-based authentication
* Protected routes
* User profile
* Product browsing
* Product search
* Product categories
* Product details
* Product reviews and ratings
* Wishlist management
* Shopping cart
* Quantity management
* Checkout
* Order placement
* Order history
* Order status tracking
* Order notifications
* Dark mode
* Responsive design

### 🛒 Shopping Experience

* Featured products
* Product categories
* Product ratings
* Stock availability
* Add to cart
* Wishlist
* Free delivery information
* Search products
* Product details page
* Order confirmation
* Payment integration

### 🔔 Notification System

ShopEase includes an order notification system that detects order-status changes and displays notifications to users.

Supported order statuses include:

* Pending
* Processing
* Shipped
* Delivered
* Cancelled

Users can:

* View notifications
* Mark notifications as read
* Mark all notifications as read
* Clear notifications
* Open orders directly from notifications

### 👨‍💼 Admin Dashboard

The admin panel provides management functionality for:

* Products
* Users
* Orders
* Coupons
* Sales data
* Order statuses
* Product inventory

### 💳 Payment Integration

The application includes **Stripe payment integration** for handling online payments during checkout.

---

## 🧰 Tech Stack

### Frontend

* React.js
* React Router
* Tailwind CSS
* Vite
* JavaScript
* Context API

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* Nodemailer

### Payment

* Stripe

### Development Tools

* Git
* GitHub
* VS Code
* npm

---

## 📁 Project Structure

```text
Ecommerce-website/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── AIRecommendations.jsx
│   │   ├── Categories.jsx
│   │   ├── FeaturedProducts.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Newsletter.jsx
│   │   ├── OfferBanner.jsx
│   │   ├── ProductCard.jsx
│   │   └── Testimonials.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   └── WishlistContext.jsx
│   │
│   ├── pages/
│   │   ├── AdminCoupons.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminOrders.jsx
│   │   ├── AdminProducts.jsx
│   │   ├── AdminUsers.jsx
│   │   ├── Cart.jsx
│   │   ├── Categories.jsx
│   │   ├── Checkout.jsx
│   │   ├── Login.jsx
│   │   ├── MyOrders.jsx
│   │   ├── OrderSuccess.jsx
│   │   ├── PaymentSuccess.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Profile.jsx
│   │   ├── Shop.jsx
│   │   ├── Signup.jsx
│   │   └── Wishlist.jsx
│   │
│   ├── data/
│   │   ├── products.js
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── makeAdmin.js
│   ├── seedProducts.js
│   ├── server.js
│   └── package.json
│
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/MunazaMunir-dev/Ecommerce-website.git
```

### 2. Navigate into the project

```bash
cd Ecommerce-website
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Install backend dependencies

```bash
cd server
npm install
```

### 5. Configure environment variables

Create a `.env` file inside the `server` folder.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

STRIPE_SECRET_KEY=your_stripe_secret_key

EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

**Never commit your `.env` file or secret keys to GitHub.**

### 6. Start the backend

Inside the `server` folder:

```bash
npm start
```

### 7. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

The frontend will normally run on:

```text
http://localhost:5173
```

The backend will normally run on:

```text
http://https://ecommerce-website-seven-ashen.vercel.app
```

---

## 🔐 Authentication

ShopEase uses JWT-based authentication.

The authentication system provides:

* Signup
* Login
* Logout
* Protected routes
* User sessions
* Admin authorization

Passwords are securely hashed using bcryptjs.

---

## 📦 Order Management

Users can place orders through the checkout system and track their order history.

Admins can manage order statuses including:

```text
Pending → Processing → Shipped → Delivered
```

Orders can also be cancelled when applicable.

---

## 🎨 UI / UX

The interface is designed to provide a clean and modern shopping experience.

### Design Highlights

* Responsive layout
* Mobile-friendly navigation
* Dark mode
* Modern product cards
* Interactive buttons
* Hover animations
* Clean typography
* Product badges
* Notification dropdown
* Responsive admin dashboard
* Modern checkout experience

---

## 📱 Responsive Design

ShopEase is designed to work across:

* 💻 Desktop
* 🖥️ Laptop
* 📱 Mobile
* 📲 Tablet

---

## 🧠 What I Learned

Building ShopEase helped me strengthen my understanding of:

* React component architecture
* React Router
* Context API
* Authentication
* REST APIs
* Express.js
* MongoDB and Mongoose
* JWT authentication
* CRUD operations
* Protected routes
* State management
* Payment integration
* Order management
* Admin dashboards
* Git and GitHub
* Responsive UI development
* Full-stack application deployment

---

## 🔮 Future Improvements

Some features that can be added in future versions:

* Product recommendation engine
* Advanced analytics
* Real-time notifications with Socket.IO
* Cloud image storage
* Advanced product filtering
* Multiple payment methods
* Product comparison
* Advanced admin reports
* Email-based order tracking
* AI-powered shopping assistant

---

## 👩‍💻 Developer

**Munaza Munir**

Full-Stack Web Developer

### Skills

React • JavaScript • Node.js • Express.js • MongoDB • Tailwind CSS • REST APIs • JWT • Git • GitHub

---

## 📄 License

This project was created for learning, portfolio development, and demonstration of full-stack web development skills.

© 2026 Munaza Munir. All rights reserved.
