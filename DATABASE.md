# Database Schema Documentation

## Overview

Leo's Pizza uses **PostgreSQL** for persistent data storage. The database is automatically initialized on first run with all required tables and default data.

## Connection

Database URL is read from `DATABASE_URL` environment variable:

```bash
# Example (cloud VPS automatically sets this)
DATABASE_URL=postgresql://user:password@host:port/database
```

## Tables

### 1. menu_items

Stores all pizzas, sides, and other items available for ordering.

**Schema:**

```sql
CREATE TABLE menu_items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(50),
  image_url VARCHAR(255),
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**Columns:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Unique item identifier |
| `name` | VARCHAR(100) | NOT NULL | Item name (e.g., "Margherita Pizza") |
| `description` | TEXT | | Long-form description |
| `price` | DECIMAL(10,2) | NOT NULL | Price in USD |
| `category` | VARCHAR(50) | | Category slug ("pizza", "sides", etc.) |
| `image_url` | VARCHAR(255) | | URL to product image |
| `is_available` | BOOLEAN | DEFAULT true | Whether item is currently available |
| `created_at` | TIMESTAMP | DEFAULT NOW() | Timestamp of creation |

**Indexes:**

```sql
CREATE INDEX idx_menu_category ON menu_items(category);
CREATE INDEX idx_menu_available ON menu_items(is_available);
```

**Example Data:**

```sql
INSERT INTO menu_items (name, description, price, category, image_url) VALUES
  ('Margherita Pizza', 'Classic tomato, mozzarella, basil', 12.99, 'pizza', '/uploads/margherita.webp'),
  ('Pepperoni Pizza', 'Tomato sauce, mozzarella, pepperoni', 14.99, 'pizza', '/uploads/pepperoni.webp'),
  ('BBQ Chicken Pizza', 'BBQ sauce, chicken, onions, cilantro', 15.99, 'pizza', '/uploads/bbq.webp'),
  ('Garlic Bread', 'Toasted bread with garlic butter', 4.99, 'sides', '/uploads/garlic-bread.webp');
```

---

### 2. orders

Stores customer orders with delivery/pickup information and status tracking.

**Schema:**

```sql
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  customer_email VARCHAR(100),
  customer_phone VARCHAR(20),
  delivery_address TEXT,
  order_type VARCHAR(20) DEFAULT 'delivery',
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Columns:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Order ID |
| `customer_name` | VARCHAR(100) | NOT NULL | Customer's full name |
| `customer_email` | VARCHAR(100) | | Customer's email address |
| `customer_phone` | VARCHAR(20) | | Customer's phone number |
| `delivery_address` | TEXT | | Delivery address (null for pickup) |
| `order_type` | VARCHAR(20) | DEFAULT 'delivery' | Either `'delivery'` or `'pickup'` |
| `total_amount` | DECIMAL(10,2) | NOT NULL | Total order amount |
| `status` | VARCHAR(50) | DEFAULT 'pending' | Order status (see below) |
| `notes` | TEXT | | Special instructions from customer |
| `created_at` | TIMESTAMP | DEFAULT NOW() | Order creation time |
| `updated_at` | TIMESTAMP | DEFAULT NOW() | Last update time |

**Order Status Values:**

```
pending    → Order received, awaiting admin confirmation
confirmed  → Admin confirmed order
preparing  → Kitchen is preparing
ready      → Ready for pickup/delivery
delivered  → Delivered to customer
cancelled  → Order cancelled
```

**Indexes:**

```sql
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);
```

**Example Data:**

```sql
INSERT INTO orders (customer_name, customer_email, customer_phone, delivery_address, order_type, total_amount, status, notes) VALUES
  ('John Doe', 'john@example.com', '555-1234', '123 Main St, City, ST 12345', 'delivery', 27.98, 'pending', 'No onions'),
  ('Jane Smith', 'jane@example.com', '555-5678', NULL, 'pickup', 12.99, 'ready', NULL);
```

---

### 3. order_items

Junction table linking orders to menu items with quantities.

**Schema:**

```sql
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL,
  menu_item_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  price_at_purchase DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE RESTRICT
);
```

**Columns:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Item ID |
| `order_id` | INTEGER | NOT NULL, FK | Reference to orders.id |
| `menu_item_id` | INTEGER | NOT NULL, FK | Reference to menu_items.id |
| `quantity` | INTEGER | NOT NULL | Quantity ordered |
| `price_at_purchase` | DECIMAL(10,2) | NOT NULL | Price at time of order |

**Foreign Keys:**
- `order_id` → `orders(id)` ON DELETE CASCADE (delete order items when order deleted)
- `menu_item_id` → `menu_items(id)` ON DELETE RESTRICT (prevent deletion of items in orders)

**Indexes:**

```sql
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_order_items_menu ON order_items(menu_item_id);
```

**Example Data:**

```sql
INSERT INTO order_items (order_id, menu_item_id, quantity, price_at_purchase) VALUES
  (1, 1, 1, 12.99),   -- Order #1: 1x Margherita
  (1, 4, 1, 4.99),    -- Order #1: 1x Garlic Bread
  (2, 2, 1, 14.99);   -- Order #2: 1x Pepperoni
```

---

### 4. admin_users

Stores admin account credentials for the dashboard.

**Schema:**

```sql
CREATE TABLE admin_users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**Columns:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | SERIAL | PRIMARY KEY | Admin ID |
| `username` | VARCHAR(50) | UNIQUE, NOT NULL | Login username |
| `password_hash` | VARCHAR(255) | NOT NULL | bcryptjs hashed password |
| `created_at` | TIMESTAMP | DEFAULT NOW() | Account creation time |

**Security Notes:**
- Passwords are hashed with **bcryptjs** (cost factor: 10)
- Hashes are salted and never stored plaintext
- Password comparison uses constant-time functions to prevent timing attacks

**Example Data:**

```sql
INSERT INTO admin_users (username, password_hash) VALUES
  ('admin', '$2b$10$...hashed...');
```

---

## Database Initialization

Tables are created automatically on server startup via `server/db.ts`:

```typescript
export async function initializeDatabase() {
  // Create tables if they don't exist
  // Seed default admin user and menu items
}
```

**Idempotency:**

All CREATE TABLE statements use `IF NOT EXISTS`, so running initialization multiple times is safe.

---

## Query Examples

### Get all available pizzas

```sql
SELECT * FROM menu_items
WHERE category = 'pizza' AND is_available = true
ORDER BY price ASC;
```

### Get order with items

```sql
SELECT 
  o.id, o.customer_name, o.status, o.total_amount, o.created_at,
  oi.menu_item_id, m.name, m.price, oi.quantity, oi.price_at_purchase
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
JOIN menu_items m ON oi.menu_item_id = m.id
WHERE o.id = 42
ORDER BY oi.id ASC;
```

### Update order status

```sql
UPDATE orders
SET status = 'ready', updated_at = NOW()
WHERE id = 42;
```

### Get recent orders

```sql
SELECT * FROM orders
ORDER BY created_at DESC
LIMIT 20;
```

### Calculate daily revenue

```sql
SELECT 
  DATE(created_at) as day,
  COUNT(*) as num_orders,
  SUM(total_amount) as daily_revenue
FROM orders
WHERE status IN ('delivered', 'ready')
GROUP BY DATE(created_at)
ORDER BY day DESC;
```

### Find popular items

```sql
SELECT 
  m.id, m.name, SUM(oi.quantity) as total_sold
FROM order_items oi
JOIN menu_items m ON oi.menu_item_id = m.id
GROUP BY m.id, m.name
ORDER BY total_sold DESC
LIMIT 10;
```

---

## Backup & Recovery

### Manual Backup

```bash
# Backup entire database
pg_dump $DATABASE_URL > backup.sql

# Backup specific table
pg_dump $DATABASE_URL --table=orders > orders_backup.sql
```

### Restore from Backup

```bash
psql $DATABASE_URL < backup.sql
```

### Cloud VPS Backups

WebStack.CEO automatically backs up the PostgreSQL database daily. Recovery available via cloud dashboard.

---

## Performance Considerations

### Indexing

Indexes are created on frequently queried columns:
- `menu_items.category` — For menu filtering
- `menu_items.is_available` — For filtering available items
- `orders.status` — For admin dashboard queries
- `orders.created_at` — For sorting recent orders

### Query Optimization

1. **Use prepared statements** — Prevents SQL injection and improves caching
2. **Join with menu_items** — Fetch item names in single query instead of N+1
3. **Add LIMIT for lists** — Prevent large result sets
4. **Use indexes** — Query planner uses indexes for WHERE clauses

### Connection Pooling

```typescript
// pg Pool manages connection reuse
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,  // Max 20 connections
  idleTimeoutMillis: 30000
});
```

---

## Scalability

### Current Limits
- Single PostgreSQL instance
- No replication or sharding
- Suitable for ~10,000 orders/month

### Future Improvements
- Read replicas for reporting queries
- Partitioning orders by date
- Redis cache for menu items
- Archive old orders to separate storage

---

## Maintenance

### Verify Database Health

```bash
# Check connection
psql $DATABASE_URL -c "SELECT NOW();"

# List all tables
psql $DATABASE_URL -c "\dt"

# Check table sizes
psql $DATABASE_URL -c "SELECT schemaname, tablename, pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size FROM pg_tables WHERE schemaname NOT IN ('pg_catalog', 'information_schema') ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;"
```

### Cleanup Old Orders

```sql
-- Archive orders older than 1 year
DELETE FROM order_items WHERE order_id IN (
  SELECT id FROM orders WHERE created_at < NOW() - INTERVAL '1 year'
);

DELETE FROM orders WHERE created_at < NOW() - INTERVAL '1 year';
```

---

## Data Privacy

**Personal Information Stored:**
- Customer names, emails, phone numbers
- Delivery addresses
- Order history

**Recommendations:**
1. Implement data retention policies (delete old orders)
2. Add encryption for sensitive fields (emails, addresses)
3. Restrict database access to application only
4. Enable SSL/TLS for all connections
5. Regular security audits

---

**Last Updated:** 2026-03-18  
**PostgreSQL Version:** 12+  
**pg Library Version:** 8.x
