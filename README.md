## Inventory & Order Management REST API

## Project Overview

A RESTful API built with **Node.js, Express.js, and MongoDB** for managing products, inventory, customers, and orders in an e-commerce platform. This project implements real-world business rules, automated inventory management, and reporting capabilities.

---

## Business Scenario

An e-commerce company currently manages inventory and orders manually through spreadsheets. The backend system needs to:

-  Maintain product records
-  Track stock in real-time
-  Manage customer information
-  Create and process orders
-  Validate stock availability
-  Calculate order totals automatically
-  Update inventory after orders
-  Track order status
-  Prevent invalid transactions

---

## Technologies Used

| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime environment |
| **Express.js** | Web framework for building REST APIs |
| **MongoDB** | NoSQL database for data storage |
| **Mongoose** | ODM library for MongoDB |
| **Postman** | API testing tool |
| **Git & GitHub** | Version control |

---

## Project Structure
┌─────────────────────────────────────────────────────┐
│          INVENTORY & ORDER MANAGEMENT API            │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌─────────────┐    ┌─────────────┐    ┌────────┐  │
│  │  server.js  │    │  package.json│    │ .env   │  │
│  └─────────────┘    └─────────────┘    └────────┘  │
│                                                     │
│  ┌──────────────────────────────────────────────┐   │
│  │                 📁 src/                      │   │
│  ├──────────────────────────────────────────────┤   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐ │   │
│  │  │ 📁 config│  │ 📁 models│  │📁 services│ │   │
│  │  │  └──db.js│  │├─Product │  │├─product  │ │   │
│  │  │          │  │├─Customer│  │├─customer │ │   │
│  │  │          │  │├─Order   │  │├─order    │ │   │
│  │  │          │  │└─OrderItem│ │└─inventory│ │   │
│  │  └──────────┘  └──────────┘  └──────────┘ │   │
│  │                                            │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐ │   │
│  │  │📁 controll│  │ 📁 dtos │  │📁 routes │ │   │
│  │  │├─product  │  │├─Product │  │├─product │ │   │
│  │  │├─customer │  │├─Customer│  │├─customer│ │   │
│  │  │├─order    │  │└─Order   │  │├─order   │ │   │
│  │  │└─inventory│  │         │  │├─inventry│ │   │
│  │  └──────────┘  └──────────┘  └──────────┘ │   │
│  │                                            │   │
│  │  ┌──────────┐  ┌──────────────────────┐   │   │
│  │  │📁excep-  │  │  📁middleware/       │   │   │
│  │  │ tions    │  │  └──errorHandler.js  │   │   │
│  │  ├─Product  │  └──────────────────────┘   │   │
│  │  ├─Customer │                              │   │
│  │  └─Insuffic │                              │   │
│  │  └─Invalid  │                              │   │
│  └─────────────┘                              │   │
│                                               │   │
└───────────────────────────────────────────────┘   │


---

##  Database Design

### Collections:

| Collection | Fields |
|------------|--------|
| **Products** | productId, productName, category, price, stockQuantity, status |
| **Customers** | customerId, name, email, phone, address |
| **Orders** | orderId, customerId, orderDate, totalAmount, status |
| **OrderItems** | orderItemId, orderId, productId, quantity, unitPrice, subtotal |

---

## 📚 API Endpoints

### 1️⃣ Product APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/products` | Create a new product |
| GET | `/api/products` | Get all products (with filters) |
| GET | `/api/products/:id` | Get product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

### 2️⃣ Customer APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/customers` | Create a new customer |
| GET | `/api/customers` | Get all customers |
| GET | `/api/customers/:id` | Get customer by ID |
| PUT | `/api/customers/:id` | Update customer |
| DELETE | `/api/customers/:id` | Delete customer |

### 3️⃣ Inventory APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/inventory` | Get all inventory |
| GET | `/api/inventory/:productId` | Get inventory by product |
| PUT | `/api/inventory/:productId/add` | Add stock |
| PUT | `/api/inventory/:productId/reduce` | Reduce stock |

### 4️⃣ Order APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create a new order |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/:id` | Get order by ID |
| PUT | `/api/orders/:id/status` | Update order status |
| GET | `/api/orders/customer/:customerId` | Get orders by customer |

### 5️⃣ Report APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports/orders` | Get orders report |
| GET | `/api/reports/sales` | Get sales report |
| GET | `/api/reports/inventory` | Get inventory report |

---

##  Sample Request & Response

### Create Order (POST /api/orders)

**Request:**
```json
{
  "customerId": "6a7adf49ea40f1df87ad1524",
  "items": [
    {
      "productId": "6a7ade1782295ce8d7ba1726",
      "quantity": 2
    },
    {
      "productId": "6a7ade2d82295ce8d7ba1728",
      "quantity": 1
    }
  ]
}

{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "orderNumber": "ORD-2026-0001",
    "customerId": "6a7adf49ea40f1df87ad1524",
    "items": [...],
    "totalAmount": 105000,
    "status": "PLACED"
  }
}
