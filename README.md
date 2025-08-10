# AGRINK – AgriLink Platform (Backend API) – MySQL/MAMP Edition

This repository contains the backend API scaffold for AGRINK adapted to MySQL using MAMP/XAMPP.

## Stack

- Backend: Node.js + Express (TypeScript)
- ORM: Sequelize
- Database: MySQL (via MAMP/XAMPP or standalone MySQL 8)
- Auth: JWT (access token)
- Common: CORS, dotenv, bcrypt, morgan

Directory layout:

```
AGRINK/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
    types/
  .env.example
  package.json
  tsconfig.json
```

## MySQL + MAMP/XAMPP Setup

1. Install MAMP (Windows/macOS) or XAMPP, then start MySQL.
2. Create a database named `agrink` (use phpMyAdmin or MySQL CLI):
   - DB host: `127.0.0.1`
   - Port: `3306`
   - User: `root`
   - Password: `root` (MAMP default; use yours if different)
3. Copy `.env.example` to `.env` and edit values if needed.

```
PORT=4000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=agrink
JWT_SECRET=change_me
```

## Install & Run

```
cd AGRINK
npm install
npm run dev
```

The API runs on `http://localhost:4000`.

On first launch, Sequelize will auto-create tables in the `agrink` database.

## Database Schema (MySQL)

- Users: id, name, email, password_hash, role (buyer/seller/admin), profile_picture
- Products: id, seller_id, name, description, price, quantity, media (JSON), location_id, posted_date
- Locations: id, market_name, latitude, longitude
- MarketDays: id, location_id, day_of_week (ENUM Sunday..Saturday)
- Orders: id, buyer_id, product_id, quantity, payment_status
- Chats: id, sender_id, receiver_id, message, timestamp

All relations are implemented via Sequelize associations.

## API Endpoints

- Auth
  - POST `/auth/register`
  - POST `/auth/login`
  - POST `/auth/logout`
- Products
  - GET `/products`
  - GET `/products/:id`
  - GET `/products/search?q=tomato&day=Sunday&marketId=1`
  - POST `/products` (seller only)
- Markets
  - GET `/markets`
  - GET `/markets/day/:day`
- Orders
  - POST `/orders` (buyer only)
  - GET `/orders/:id`
- Chat
  - POST `/chat/send`
  - GET `/chat/history/:userId`

## Notes

- This is the backend only. A Next.js frontend can consume these endpoints.
- Real-time chat (Socket.io) and payment integrations (Telebirr, M-Pesa) are stubbed for future work.
- For production, use migrations instead of `sync({ alter: true })`, and rotate a strong `JWT_SECRET`.

