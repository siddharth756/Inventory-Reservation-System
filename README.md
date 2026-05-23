# Inventory Reservation System

Backend API for an Inventory Reservation System similar to e-commerce checkout inventory locking.

Built with:
- Node.js
- Express.js
- PostgreSQL (Neon)
- Sequelize ORM
- Swagger/OpenAPI

---

# Features

- Product Management
- Inventory Reservation
- Reservation Confirmation
- Reservation Release
- Reservation Expiry
- Concurrency Safe Stock Handling
- Idempotency Support
- Swagger Documentation
- Automated Tests

---

# Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Sequelize
- Swagger UI
- Jest
- Supertest

---

# Project Structure

```bash
src/
├── config/
├── controllers/
├── jobs/
├── models/
├── routes/
├── services/
├── swagger/
├── tests/
├── app.js
└── server.js
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>

cd inventory-reservation-system
```

---

# Install Dependencies

```bash
npm install
```

---

# Required Packages

```bash
npm install express cors dotenv morgan sequelize pg pg-hstore swagger-ui-express yamljs

npm install --save-dev nodemon jest supertest
```

---

# Environment Variables

Create `.env`

```env
PORT=5000

DATABASE_URL=your_neon_postgresql_connection_url
```

---

# Run Server

```bash
npm run dev
```

---

# API Base URL

```text
http://localhost:5000/api
```

---

# Swagger Documentation

```text
http://localhost:5000/api-docs
```

---

# Database Models

## Product

| Field | Type |
|---|---|
| id | UUID |
| name | String |
| sku | String |
| total_quantity | Integer |
| available_quantity | Integer |

---

## Reservation

| Field | Type |
|---|---|
| id | UUID |
| product_id | UUID |
| quantity | Integer |
| status | ENUM |
| expires_at | Date |

---

## Idempotency

| Field | Type |
|---|---|
| id | UUID |
| idempotency_key | String |
| request_hash | Text |
| response_data | JSONB |

---

# Reservation Status

- PENDING
- CONFIRMED
- RELEASED
- EXPIRED

---

# API Endpoints

# Product APIs

## Create Product

```http
POST /api/products
```

Body:
```json
{
  "name": "iPhone 15",
  "sku": "IPHONE-15",
  "total_quantity": 10
}
```

---

## Get Products

```http
GET /api/products
```

---

## Get Product By ID

```http
GET /api/products/:id
```

---

# Reservation APIs

## Create Reservation

```http
POST /api/reservations
```

Headers:
```text
Idempotency-Key: unique-key
```

Body:
```json
{
  "product_id": "product-id",
  "quantity": 2
}
```

---

## Get Reservation

```http
GET /api/reservations/:id
```

---

## Confirm Reservation

```http
POST /api/reservations/:id/confirm
```

---

## Release Reservation

```http
POST /api/reservations/:id/release
```

---

## Expire Reservations

```http
POST /api/reservations/expire
```

---

# Concurrency Handling

This system prevents inventory overselling using:

- PostgreSQL Transactions
- Row Level Locking
- Sequelize Transactions
- `SELECT FOR UPDATE`

Example:

```text
Stock = 1

10 concurrent reservation requests

Result:
1 success
9 fail
```

This guarantees inventory consistency.

---

# Idempotency Handling

The reservation API supports:

```text
Idempotency-Key
```

Behavior:

- Same key + same request → returns same reservation
- Same key + different request → returns conflict error

This prevents duplicate reservations during retries.

---

# Reservation Expiry

Reservations expire after:

```text
10 minutes
```

Expired reservations:
- Change status to `EXPIRED`
- Return stock back to inventory

---

# Error Handling

Handled errors:

- Product not found
- Reservation not found
- Duplicate SKU
- Invalid quantity
- Not enough stock
- Missing Idempotency-Key
- Idempotency conflict
- Confirm expired reservation
- Release confirmed reservation

---

# Running Tests

```bash
npm test
```

---

# Test Coverage

Included tests:

- Product creation
- Reservation creation
- Reservation confirmation
- Reservation release
- Reservation expiry
- Idempotency behavior
- Concurrent reservation handling

---

# Author

Siddharth