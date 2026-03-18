# API Documentation - Leo's Pizza

## Base URL

```
https://pizza.cloud.webstack.ceo/api
```

## Authentication

### Admin Routes

Admin routes (`/api/admin/*`) require authentication via:

1. **Login** to obtain a session token
2. **Include token** in subsequent requests via `Authorization: Bearer <token>` header
3. Token is also stored in HTTP-only cookies for security

```bash
# Login first
curl -X POST https://pizza.cloud.webstack.ceo/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "leo123"}'

# Use returned token in admin requests
curl -X GET https://pizza.cloud.webstack.ceo/api/admin/orders \
  -H "Authorization: Bearer <token>"
```

### Response Format

All endpoints return JSON:

```json
{
  "success": true,
  "data": { /* response data */ },
  "error": null
}
```

Or on error:

```json
{
  "success": false,
  "data": null,
  "error": "Error message"
}
```

---

## Public Endpoints

### Menu

#### GET /menu

Retrieve all available menu items.

**Request:**
```bash
GET /api/menu
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Margherita Pizza",
      "description": "Classic tomato, mozzarella, basil",
      "price": 12.99,
      "category": "pizza",
      "image_url": "/uploads/pizza-1.webp",
      "is_available": true,
      "created_at": "2026-03-18T10:00:00Z"
    }
  ]
}
```

**Status Codes:**
- `200 OK` — Menu retrieved successfully
- `500 Internal Server Error` — Database error

---

#### GET /menu/:id

Retrieve a specific menu item by ID.

**Request:**
```bash
GET /api/menu/1
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Margherita Pizza",
    "description": "Classic tomato, mozzarella, basil",
    "price": 12.99,
    "category": "pizza",
    "image_url": "/uploads/pizza-1.webp",
    "is_available": true
  }
}
```

**Status Codes:**
- `200 OK` — Item found
- `404 Not Found` — Item does not exist
- `500 Internal Server Error` — Database error

---

#### GET /menu/category/:category

Retrieve menu items by category.

**Request:**
```bash
GET /api/menu/category/pizza
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    { /* menu item */ },
    { /* menu item */ }
  ]
}
```

**Status Codes:**
- `200 OK` — Items retrieved
- `500 Internal Server Error` — Database error

---

### Orders

#### POST /orders

Create a new customer order.

**Request:**
```bash
POST /api/orders
Content-Type: application/json

{
  "customer_name": "John Doe",
  "customer_email": "john@example.com",
  "customer_phone": "555-1234",
  "delivery_address": "123 Main St, City, State 12345",
  "order_type": "delivery",
  "total_amount": 27.98,
  "notes": "No onions, extra sauce",
  "items": [
    {
      "menu_item_id": 1,
      "quantity": 2,
      "price_at_purchase": 12.99
    }
  ]
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "order_id": 42,
    "status": "pending",
    "total_amount": 27.98,
    "created_at": "2026-03-18T14:30:00Z"
  }
}
```

**Request Fields:**
- `customer_name` (string, required) — Customer's full name
- `customer_email` (string, optional) — Customer email for notifications
- `customer_phone` (string, optional) — Customer phone number
- `delivery_address` (string, required for delivery) — Delivery address
- `order_type` (string, required) — Either `"delivery"` or `"pickup"`
- `total_amount` (number, required) — Total order amount in dollars
- `notes` (string, optional) — Special instructions
- `items` (array, required) — Array of order items
  - `menu_item_id` (number) — ID of menu item
  - `quantity` (number) — Quantity ordered
  - `price_at_purchase` (number) — Price at time of order

**Status Codes:**
- `201 Created` — Order created successfully
- `400 Bad Request` — Missing or invalid fields
- `404 Not Found` — Menu item not found
- `500 Internal Server Error` — Database error

---

#### GET /orders/:id

Retrieve order details and current status.

**Request:**
```bash
GET /api/orders/42
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": 42,
    "customer_name": "John Doe",
    "customer_email": "john@example.com",
    "customer_phone": "555-1234",
    "delivery_address": "123 Main St, City, State 12345",
    "order_type": "delivery",
    "total_amount": 27.98,
    "status": "preparing",
    "notes": "No onions, extra sauce",
    "created_at": "2026-03-18T14:30:00Z",
    "updated_at": "2026-03-18T14:35:00Z",
    "items": [
      {
        "id": 1,
        "menu_item_id": 1,
        "name": "Margherita Pizza",
        "quantity": 2,
        "price_at_purchase": 12.99
      }
    ]
  }
}
```

**Status Codes:**
- `200 OK` — Order found
- `404 Not Found` — Order does not exist
- `500 Internal Server Error` — Database error

---

### Contact

#### POST /contact

Submit a contact form message.

**Request:**
```bash
POST /api/contact
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "555-5678",
  "message": "I have a question about catering services."
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "message": "Thank you for contacting us. We'll get back to you soon."
  }
}
```

**Request Fields:**
- `name` (string, required) — Sender's name
- `email` (string, required) — Sender's email
- `phone` (string, optional) — Sender's phone
- `message` (string, required) — Message content

**Status Codes:**
- `200 OK` — Message received
- `400 Bad Request` — Missing required fields
- `500 Internal Server Error` — Server error

**Note:** Currently logs to console. In production, integrate with email service.

---

## Admin Endpoints

### Authentication

#### POST /auth/login

Admin login endpoint.

**Request:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "leo123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "username": "admin"
  }
}
```

**Status Codes:**
- `200 OK` — Login successful
- `401 Unauthorized` — Invalid credentials
- `500 Internal Server Error` — Server error

**Token:** 
- Valid for current session
- Stored as HTTP-only cookie
- Include in subsequent admin requests via `Authorization: Bearer <token>` header

---

#### POST /auth/logout

Admin logout endpoint. Requires authentication.

**Request:**
```bash
POST /api/auth/logout
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { "message": "Logged out successfully" }
}
```

---

### Orders (Admin)

#### GET /admin/orders

Retrieve all orders. Requires authentication.

**Request:**
```bash
GET /api/admin/orders
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": 42,
      "customer_name": "John Doe",
      "total_amount": 27.98,
      "status": "preparing",
      "order_type": "delivery",
      "created_at": "2026-03-18T14:30:00Z",
      "updated_at": "2026-03-18T14:35:00Z"
    }
  ]
}
```

**Status Codes:**
- `200 OK` — Orders retrieved
- `401 Unauthorized` — Invalid or missing token
- `500 Internal Server Error` — Database error

---

#### PUT /admin/orders/:id

Update order status. Requires authentication.

**Request:**
```bash
PUT /api/admin/orders/42
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "ready"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": 42,
    "status": "ready",
    "updated_at": "2026-03-18T14:40:00Z"
  }
}
```

**Valid Status Values:**
- `pending` — Order received, awaiting confirmation
- `confirmed` — Order confirmed, preparing ingredients
- `preparing` — Currently being prepared
- `ready` — Ready for pickup/delivery
- `delivered` — Delivered to customer
- `cancelled` — Order cancelled

**Status Codes:**
- `200 OK` — Order updated
- `401 Unauthorized` — Invalid or missing token
- `404 Not Found` — Order does not exist
- `400 Bad Request` — Invalid status value
- `500 Internal Server Error` — Database error

---

#### DELETE /admin/orders/:id

Cancel an order. Requires authentication.

**Request:**
```bash
DELETE /api/admin/orders/42
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { "message": "Order cancelled successfully" }
}
```

**Status Codes:**
- `200 OK` — Order cancelled
- `401 Unauthorized` — Invalid or missing token
- `404 Not Found` — Order does not exist
- `500 Internal Server Error` — Database error

---

### Menu (Admin)

#### GET /admin/menu

Retrieve all menu items (admin view with all fields). Requires authentication.

**Request:**
```bash
GET /api/admin/menu
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Margherita Pizza",
      "description": "Classic tomato, mozzarella, basil",
      "price": 12.99,
      "category": "pizza",
      "image_url": "/uploads/pizza-1.webp",
      "is_available": true,
      "created_at": "2026-03-18T10:00:00Z"
    }
  ]
}
```

---

#### POST /admin/menu

Create a new menu item. Requires authentication.

**Request:**
```bash
POST /api/admin/menu
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Veggie Pizza",
  "description": "Loaded with fresh vegetables",
  "price": 13.99,
  "category": "pizza",
  "image_url": "/uploads/veggie-pizza.webp",
  "is_available": true
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "id": 5,
    "name": "Veggie Pizza",
    "price": 13.99,
    "created_at": "2026-03-18T15:00:00Z"
  }
}
```

**Request Fields:**
- `name` (string, required) — Item name
- `description` (string, optional) — Item description
- `price` (number, required) — Price in dollars
- `category` (string, optional) — Category (e.g., "pizza", "sides")
- `image_url` (string, optional) — URL to item image
- `is_available` (boolean, optional, default: true) — Item availability

**Status Codes:**
- `201 Created` — Item created
- `401 Unauthorized` — Invalid or missing token
- `400 Bad Request` — Missing required fields
- `500 Internal Server Error` — Database error

---

#### PUT /admin/menu/:id

Update a menu item. Requires authentication.

**Request:**
```bash
PUT /api/admin/menu/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Margherita Pizza",
  "price": 13.99,
  "is_available": false
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Margherita Pizza",
    "price": 13.99,
    "is_available": false,
    "updated_at": "2026-03-18T15:05:00Z"
  }
}
```

**Status Codes:**
- `200 OK` — Item updated
- `401 Unauthorized` — Invalid or missing token
- `404 Not Found` — Item does not exist
- `500 Internal Server Error` — Database error

---

#### DELETE /admin/menu/:id

Delete a menu item. Requires authentication.

**Request:**
```bash
DELETE /api/admin/menu/5
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { "message": "Menu item deleted successfully" }
}
```

**Status Codes:**
- `200 OK` — Item deleted
- `401 Unauthorized` — Invalid or missing token
- `404 Not Found` — Item does not exist
- `500 Internal Server Error` — Database error

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "data": null,
  "error": "Error description"
}
```

### Common Errors

| Code | Error | Cause |
|------|-------|-------|
| 400 | Bad Request | Invalid request body or missing required fields |
| 401 | Unauthorized | Missing or invalid authentication token |
| 404 | Not Found | Resource (order, menu item) does not exist |
| 500 | Internal Server Error | Server or database error |

---

## Rate Limiting

Currently no rate limiting implemented. Future versions may include:
- 100 requests/minute per IP for public endpoints
- 500 requests/minute per token for admin endpoints

---

## Pagination

Currently no pagination implemented. Large result sets return all rows. Future improvement:

```bash
GET /api/admin/orders?page=1&limit=20
```

---

## Versioning

API version: **v1**

All endpoints use `/api/` prefix. Future versions will use `/api/v2/`, etc.

---

## CORS

No CORS headers needed — frontend and backend share the same domain.

---

**Last Updated:** 2026-03-18  
**API Version:** 1.0
