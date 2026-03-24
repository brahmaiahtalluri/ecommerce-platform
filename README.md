# 🛒 Full-Stack E-Commerce Platform

A modern, responsive e-commerce dashboard featuring Role-Based Access Control (RBAC), secure user authentication, and a dynamic product inventory system.

## 🚀 Tech Stack
* **Frontend:** React.js, Vite, CSS3 (Modern UI/UX with glassmorphism and hover effects)
* **Backend:** Java, Spring Boot, Spring Security, Spring Data JPA
* **Database:** MySQL
* **Security:** BCrypt Password Encoding, Basic Authentication (Base64)

## ✨ Key Features
* **Role-Based Access Control (RBAC):** Distinct `Admin` and `User` roles.
* **Dynamic Inventory Management:** Admins can securely Add and Delete products via the UI.
* **User Profile Management:** Users can view and update their email and passwords securely.
* **Database Seeding:** Auto-generates default admin/user accounts on startup.
* **Responsive Design:** Modern CSS grid layout that adapts to any screen size.

## 🔐 Default Test Accounts
* **Admin Access:** `admin` / `admin123` *(Has full CRUD access to products)*
* **User Access:** `user` / `user123` *(Read-only access to products)*

## 🛠️ How to Run Locally

### 1. Database Setup
Create a MySQL database named `ecommerce_db`. Spring Boot will automatically generate the required tables on startup.

### 2. Backend (Spring Boot)
1. Navigate to the `backend` directory.
2. Update `application.properties` with your MySQL username and password.
3. Run the application (starts on `http://localhost:8080`).

### 3. Frontend (React/Vite)
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`
4. Open `http://localhost:5173` in your browser.