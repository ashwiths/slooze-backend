# Role-Based Food Ordering System

## 1. Project Overview
Backend for a role-based food ordering system featuring comprehensive RBAC (Role-Based Access Control) and country-based access restrictions.

## 2. Tech Stack
- Node.js
- Express
- MongoDB + Mongoose
- JWT Auth

## 3. Features
- **Authentication (JWT)**
- **Role-based access** (Admin, Manager, Member)
- **Country restriction** (India / America)
- **Orders system**
- **Payment system** (Admin only)

## 4. How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set up your environment variables by copying `.env.example` to `.env` and adding your configuration.
3. Start the server:
   ```bash
   node src/app.js
   ```

## 5. API Endpoints

- `POST /auth/login`
- `GET /restaurants`
- `POST /orders`
- `POST /orders/cancel`
- `POST /orders/checkout`
- `POST /payment`

## 🧠 Role-Based Access

- Admin:
  - Full access (orders, payment, cancel, checkout)

- Manager:
  - Can create, cancel, checkout orders
  - Cannot manage payment

- Member:
  - Can only create orders
  - Cannot cancel or checkout

## 🌍 Country-Based Access

Users can only view restaurants from their assigned country (India / America).