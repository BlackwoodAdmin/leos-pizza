# Architecture Guide - Leo's Pizza Platform

## System Overview

The Leo's Pizza platform is a traditional client-server web application with a clear separation between frontend and backend.

```
┌──────────────────────────┐
│   Web Browser       │ (Public & Admin UI)
│  (HTML/CSS/JS)      │
└──────────────────┬───────┘
           │ HTTP/AJAX
           ▼
┌──────────────────────────┐
│   Express Server    │ (Node.js backend)
│  (Routes & Logic)   │
└──────────────────┬───────┘
           │ SQL
           ▼
┌──────────────────────────┐
│   PostgreSQL DB     │ (Orders, Menu, Auth)
│  (Data Storage)     │
└──────────────────────────┘
```

## Frontend Architecture

### File Structure

```
src/
├── index.html          # Root HTML document
├── css/
│   └── styles.css      # Global styles (Tailwind-inspired)
└── js/
    ├── main.js         # App initialization & page routing
    ├── cart.js         # Shopping cart state & logic
    ├── menu.js         # Menu rendering & filtering
    ├── checkout.js     # Checkout form & order creation
    ├── admin.js        # Admin dashboard & CRUD operations
    └── api.js          # HTTP client for backend API
```

### Page Routing

Routing is handled client-side in `js/main.js` without a framework:

```javascript
const routes = {
  '/': renderHome,
  '/menu': renderMenu,
  '/checkout': renderCheckout,
  '/order-tracking': renderOrderTracking,
  '/about': renderAbout,
  '/contact': renderContact,
  '/admin': renderAdminDashboard,
};
```

URL hash changes are monitored to update page content dynamically.

### State Management

**Cart State:**
```javascript
// Stored in localStorage and memory
const cartState = {
  items: [{ id, name, price, quantity }],
  total: number,
  deliveryType: 'delivery' | 'pickup'
};
```

Cart is persisted to `localStorage` for session recovery.

**Admin Session:**
```javascript
// Stored in memory (cleared on logout)
const adminSession = {
  isAuthenticated: boolean,
  token: string, // Stored as HTTP-only cookie
  user: { username: string }
};
```

### Component Pattern

Frontend is built using vanilla DOM manipulation with a simple component pattern:

```javascript
function renderMenuItem(item) {
  const el = document.createElement('div');
  el.className = 'menu-item';
  el.innerHTML = `
    <img src="${item.image_url}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p>$${item.price.toFixed(2)}</p>
    <button onclick="addToCart(${item.id})">Add to Cart</button>
  `;
  return el;
}
```

## Backend Architecture

### File Structure

```
server/
├── index.ts           # Express app setup & middleware
├── db.ts              # Database initialization & queries
├── auth.ts            # Authentication middleware
├── types.ts           # TypeScript interfaces
└── routes/
    ├── api.ts         # Public API endpoints
    ├── admin.ts       # Admin endpoints
    └── auth.ts        # Authentication endpoints
```

### Express Server Setup

```typescript
// server/index.ts
const app = express();

// Middleware
app.use(express.json());
app.use(express.static('dist'));
app.use(authMiddleware);

// Routes
app.use('/api', apiRoutes);        // Public API
app.use('/api/admin', adminRoutes); // Admin API

// Start server
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
```

### Database Layer

Database queries use the `pg` library with prepared statements for security:

```typescript
// server/db.ts
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// All queries use parameterized statements
export async function getMenuItems() {
  const result = await pool.query('SELECT * FROM menu_items WHERE is_available = true');
  return result.rows;
}

export async function createOrder(customerName, items, total) {
  const result = await pool.query(
    'INSERT INTO orders (customer_name, total_amount) VALUES ($1, $2) RETURNING id',
    [customerName, total]
  );
  return result.rows[0];
}
```

### Authentication

#### Admin Login Flow

```
1. User submits login form
   ↓
2. POST /api/auth/login { username, password }
   ↓
3. Backend hashes password with bcryptjs
   ↓
4. Compare against admin_users table
   ↓
5a. Match → Generate session token, set HTTP-only cookie, return success
5b. No match → Return 401 Unauthorized
   ↓
6. Frontend stores token in cookie (set by server)
   ↓
7. All admin requests include token in Authorization header
   ↓
8. Backend validates token with authMiddleware
```

#### Password Hashing

Using `bcryptjs` (pure JavaScript, no native dependencies):

```typescript
import bcryptjs from 'bcryptjs';

// Hash on user creation
const hash = await bcryptjs.hash(password, 10);

// Verify on login
const isValid = await bcryptjs.compare(password, hash);
```

### Middleware Stack

```typescript
// 1. Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// 2. Body parsing
app.use(express.json());

// 3. Static file serving
app.use(express.static('dist'));

// 4. Admin authentication (guards /api/admin routes)
app.use('/api/admin', authMiddleware);

// 5. Route handlers
app.use('/api', apiRoutes);
app.use('/api/admin', adminRoutes);

// 6. 404 fallback to SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});
```

## Data Flow Examples

### Example 1: Viewing Menu

```
User visits /menu
        ↓
Frontend: GET /api/menu
        ↓
Backend: Query menu_items table
        ↓
Return: [{ id, name, price, image_url, ... }]
        ↓
Frontend: Render menu items on page
```

### Example 2: Creating an Order

```
User adds items to cart and clicks Checkout
        ↓
Frontend: Show checkout form
        ↓
User enters delivery address and confirms
        ↓
Frontend: POST /api/orders { items: [...], customer_name, address, ... }
        ↓
Backend:
  1. Create orders row
  2. Create order_items rows for each item
  3. Return order_id
        ↓
Frontend: Redirect to order tracking page with order_id
        ↓
User can view order status via GET /api/orders/:id
```

### Example 3: Admin Updating Order Status

```
Admin logs in
        ↓
Frontend: POST /api/auth/login { username, password }
        ↓
Backend: Validate credentials, set HTTP-only cookie
        ↓
Frontend: Redirect to admin dashboard
        ↓
Frontend: GET /api/admin/orders (with auth header)
        ↓
Backend: authMiddleware validates token, returns orders
        ↓
Admin clicks "Mark as Ready" on an order
        ↓
Frontend: PUT /api/admin/orders/42 { status: 'ready' }
        ↓
Backend: Update orders table, return updated order
        ↓
Frontend: Refresh admin dashboard
```

## Deployment Architecture

### Cloud VPS Setup

```
WebStack.CEO VPS (Linux)
├── Node.js Runtime
├── PostgreSQL Database
├── PM2 Process Manager
├── Nginx (reverse proxy)
└── SSL/TLS Certificates
```

### Build Pipeline

```bash
# 1. TypeScript compilation
tsconfig.json → tsc → dist/server/

# 2. Frontend bundling
vite.config.ts → vite build → dist/

# 3. Production bundle
dist/
├── server/index.js (compiled backend)
├── index.html (compiled frontend)
├── assets/*.js (bundled frontend code)
└── assets/*.css (bundled styles)
```

### Process Management (PM2)

```javascript
// ecosystem.config.cjs
module.exports = {
  apps: [{
    name: 'app',
    script: 'dist/server/index.js',
    env: { NODE_ENV: 'production', PORT: 3000 },
    error_file: './logs/error.log',
    out_file: './logs/out.log',
  }]
};
```

PM2 automatically:
- Restarts the app on crash
- Manages logs
- Handles graceful shutdowns

## Security Considerations

### Input Validation

- All user inputs validated on backend
- SQL injection prevented via parameterized queries
- XSS prevention via proper HTML escaping

### Authentication

- Passwords hashed with bcryptjs (not stored plaintext)
- Admin token validation on each request
- HTTP-only cookies (not accessible to JavaScript)

### CORS

- Frontend and backend on same origin (same domain)
- No cross-origin requests needed

### Environment Variables

- Sensitive data (DATABASE_URL) in `.env` only
- Never committed to git
- Server loads from environment

## Performance Optimizations

### Frontend

- Lazy loading menu images
- Debounced search/filter operations
- localStorage caching for cart

### Backend

- Database connection pooling (pg Pool)
- Indexed queries on frequently searched columns (order status, menu category)
- Minimized database round-trips

### Deployment

- Vite for fast builds and hot module replacement
- TypeScript for compile-time error checking
- Single Node.js process (small tier)

## Scaling Strategy

### Current (Small Tier)
- Single Node.js process
- Single PostgreSQL instance
- Suitable for ~100 concurrent users

### Future (Medium Tier)
- Multiple Node.js replicas
- Load balancer
- Database read replicas
- Redis cache layer for sessions/cart

### Future (Large Tier)
- Kubernetes orchestration
- Microservices (orders, menu, auth)
- CDN for static assets
- Message queue for async operations

## Error Handling

### Frontend

```javascript
function handleApiError(error) {
  if (error.status === 401) {
    // Redirect to login
  } else if (error.status === 500) {
    // Show error message
  }
}
```

### Backend

```typescript
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});
```

## Testing

Currently no automated tests. Future improvements:

- Unit tests for API handlers (Jest)
- Integration tests for database operations
- E2E tests for user flows (Playwright)
- Load testing (k6)

---

**Last Updated:** 2026-03-18
