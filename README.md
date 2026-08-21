# 🛍️ ShopEase — Full-Stack E-Commerce Website

A modern, responsive and fully functional **full-stack e-commerce application** built with React, Node.js, Express, MongoDB and Tailwind CSS.

ShopEase provides a complete online shopping experience with authentication, product browsing, search, wishlist, shopping cart, order tracking, notifications and a responsive modern UI.

---

## 🌐 Live Demo

🚀 **Live Website:** `ADD_YOUR_VERCEL_LINK_HERE`

📂 **GitHub Repository:** `https://github.com/MunazaMunir-dev/Ecommerce-website`

---

## ✨ Features

### 👤 User Authentication

* User signup and login
* JWT-based authentication
* Protected routes
* User profile
* Logout functionality

### 🛍️ Shopping Experience

* Browse products
* Product details page
* Product categories
* Product search
* Product ratings
* Featured products
* Stock availability
* Responsive product cards

### 🛒 Shopping Cart

* Add products to cart
* Remove products
* Update quantities
* Cart item count
* Persistent cart using local storage
* Out-of-stock handling

### ❤️ Wishlist

* Add products to wishlist
* Remove products from wishlist
* Wishlist item count
* Login protection
* Persistent wishlist functionality

### 📦 Orders

* Place orders
* View personal orders
* Order status tracking
* Order history
* Order status updates

### 🔔 Notifications

* Order status notifications
* Unread notification count
* Mark notification as read
* Mark all notifications as read
* Clear notifications
* Automatic order-status polling

### 🔎 Search

* Search products
* Search results through URL parameters
* Responsive search interface

### 🌙 Dark Mode

* Light/Dark mode
* Theme persistence
* Responsive dark UI

### 📱 Responsive Design

Fully responsive across:

* Desktop
* Laptop
* Tablet
* Mobile

---

## 🎨 UI / UX

ShopEase uses a clean and modern e-commerce interface focused on:

* Minimal visual hierarchy
* Consistent spacing
* Responsive layouts
* Product-focused presentation
* Smooth hover interactions
* Modern cards and buttons
* Accessible navigation
* Light and dark themes

The interface was designed using **Tailwind CSS** with reusable React components.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router DOM
* Tailwind CSS
* JavaScript
* Vite
* Context API

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* REST APIs

### Development Tools

* VS Code
* Git
* GitHub
* Vercel

---

## 🏗️ Project Architecture

```text
ShopEase
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 📸 Screenshots

### 🏠 Homepage

Add your homepage screenshot here:

```md
![ShopEase Homepage](./screenshots/homepage.png)
```

### 🛍️ Products

```md
![ShopEase Products](./screenshots/products.png)
```

### 🛒 Shopping Cart

```md
![ShopEase Cart](./screenshots/cart.png)
```

### ❤️ Wishlist

```md
![ShopEase Wishlist](./screenshots/wishlist.png)
```

### 👤 User Profile

```md
![ShopEase Profile](./screenshots/profile.png)
```

### 📦 Orders

```md
![ShopEase Orders](./screenshots/orders.png)
```

> Create a `screenshots` folder in your repository and place your project screenshots inside it.

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/MunazaMunir-dev/Ecommerce-website.git
```

### 2. Navigate to the project

```bash
cd Ecommerce-website
```

### 3. Install frontend dependencies

```bash
cd client
npm install
```

### 4. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

For the frontend, create the required environment variables according to your deployment configuration.

> Never commit your `.env` file or database credentials to GitHub.

---

## ▶️ Run the Application

### Start Backend

```bash
cd server
npm run dev
```

Backend will run on:

```text
http://localhost:5000
```

### Start Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Frontend will run on the local Vite development server.

---

## 🔌 Main API Functionality

The backend provides REST APIs for:

| Feature        | Functionality                  |
| -------------- | ------------------------------ |
| Authentication | Signup, Login                  |
| Products       | Product listing and details    |
| Wishlist       | Add, remove and fetch wishlist |
| Cart           | Cart management                |
| Orders         | Create and retrieve orders     |
| Users          | User information               |
| Notifications  | Order status updates           |

---

## 🔒 Security

The application implements:

* JWT authentication
* Protected API routes
* Authorization middleware
* User-specific wishlist
* User-specific orders
* Environment variables for secrets
* Authentication checks for protected functionality

---

## 📱 Responsive Experience

ShopEase is designed to provide a consistent experience across different screen sizes.

```text
Desktop       ████████████████████
Laptop        █████████████████
Tablet        █████████████
Mobile        █████████
```

---

## 🚀 Deployment

### Frontend

The frontend can be deployed using:

* Vercel

### Backend

The backend can be deployed using platforms such as:

* Render
* Railway

### Database

MongoDB Atlas is used for cloud database management.

---

## 🧠 What I Learned

Building ShopEase helped me strengthen my practical understanding of:

* React component architecture
* React Context API
* Authentication and authorization
* REST API development
* MongoDB database integration
* Mongoose models
* Express middleware
* JWT authentication
* CRUD operations
* State management
* Local storage
* Responsive UI design
* Tailwind CSS
* Git and GitHub
* Full-stack application deployment

---

## 🔮 Future Improvements

Planned improvements include:

* Online payment integration
* Admin dashboard
* Product management system
* Advanced filtering and sorting
* Product reviews and comments
* Email notifications
* Order invoice generation
* Coupon and discount system
* Product recommendations
* Analytics dashboard

---

## 👩‍💻 Developer

### Munaza Munir

Full-Stack Web Developer focused on building modern, responsive and user-friendly web applications.

**Tech:** React • JavaScript • Node.js • Express • MongoDB • Tailwind CSS

---

## 📬 Contact

If you'd like to discuss a project, collaboration or freelance opportunity, feel free to connect with me.

* GitHub: `https://github.com/MunazaMunir-dev`
* LinkedIn: `ADD_YOUR_LINKEDIN_URL`
* Portfolio: `ADD_YOUR_PORTFOLIO_URL`

---

## ⭐ Support

If you found this project useful or interesting, consider giving the repository a ⭐ on GitHub.

---

**Built with ❤️ using React, Node.js, Express, MongoDB and Tailwind CSS.**
