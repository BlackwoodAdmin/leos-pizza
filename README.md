# Leo's Pizza Place - Online Ordering Platform

A full-stack pizza ordering platform featuring a public storefront, shopping cart system, order management, and admin dashboard.

## 🚀 Live Demo

**Website:** https://pizza.cloud.webstack.ceo

**Admin Dashboard:** https://pizza.cloud.webstack.ceo/admin
- Username: `admin`
- Password: `leo123`

## 📋 Features

### Public Features
- **Homepage** — Hero banner, featured items, business information
- **Menu** — Browsable pizza and item catalog with category filtering
- **Shopping Cart** — Slide-out cart with real-time item management
- **Checkout** — Delivery and pickup options with customer details
- **Order Tracking** — Track order status in real-time
- **About & Contact** — Business info, hours, and contact form

### Admin Features
- **Order Dashboard** — Live view of all orders with status management
- **Menu Manager** — Add, edit, and delete menu items with custom images
- **Order Analytics** — Track order history and statistics
- **Secure Authentication** — Admin login with bcrypt-hashed passwords

## 🛠 Technology Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend** | Node.js, Express |
| **Database** | PostgreSQL |
| **Image Generation** | AI-powered image generation |
| **Hosting** | WebStack.CEO Cloud (VPS) |
| **Process Manager** | PM2 |

## 📦 Project Structure

```
leo-pizza/
├── public/                    # Static assets & generated images
│   ├── uploads/              # User-uploaded menu item images
│   └── images/               # Generated product images
├── src/
│   ├── index.html           # Main HTML entry point
│   ├── css/
│   │   └── styles.css       # Global styles
│   └── js/
│       ├── main.js          # App initialization & routing
│       ├── cart.js          # Shopping cart logic
│       ├── menu.js          # Menu rendering & filtering
│       ├── checkout.js      # Checkout flow
│       ├── admin.js         # Admin panel functionality
│       └── api.js           # API client functions
├── server/
│   ├── index.ts             # Express server entry point
│   ├── db.ts                # Database initialization & queries
│   ├── auth.ts              # Authentication middleware
│   ├── routes/
│   │   ├── api.ts           # API endpoints (orders, menu)
│   │   ├── admin.ts         # Admin endpoints
│   │   └── auth.ts          # Authentication routes
│   └── types.ts             # TypeScript type definitions
├── ecosystem.config.cjs     # PM2 configuration
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build configuration
└── .env                      # Environment variables (git-ignored)
```

## 📝 Database Schema

### Tables

#### `menu_items`
Stores all pizzas and items available for order.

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

#### `orders`
Stores customer orders and their status.

```sql
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  customer_email VARCHAR(100),
  customer_phone VARCHAR(20),
  delivery_address TEXT,
  order_type VARCHAR(20) DEFAULT 'delivery', -- delivery or pickup
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- pending, confirmed, preparing, ready, delivered, cancelled
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### `order_items`
Links orders to menu items with quantities.

```sql
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menu_item_id INTEGER NOT NULL REFERENCES menu_items(id),
  quantity INTEGER NOT NULL,
  price_at_purchase DECIMAL(10, 2) NOT NULL
);
```

#### `admin_users`
Stores admin account credentials.

```sql
CREATE TABLE admin_users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🔌 API Endpoints

All API endpoints return JSON. See [API.md](API.md) for full documentation.

### Public Endpoints

```
GET  /api/menu                    # Get all menu items
GET  /api/menu/:id                # Get single menu item
GET  /api/menu/category/:category # Get items by category

POST /api/orders                  # Create new order
GET  /api/orders/:id              # Get order details & status
POST /api/contact                 # Submit contact form
```

### Admin Endpoints

```
POST   /api/admin/login           # Admin login
POST   /api/admin/logout          # Admin logout

GET    /api/admin/orders          # Get all orders
PUT    /api/admin/orders/:id      # Update order status
DELETE /api/admin/orders/:id      # Cancel order

GET    /api/admin/menu            # Get all menu items (admin view)
POST   /api/admin/menu            # Create menu item
PUT    /api/admin/menu/:id        # Update menu item
DELETE /api/admin/menu/:id        # Delete menu item
```

## 🔐 Authentication

### Admin Login

Default credentials:
- **Username:** `admin`
- **Password:** `leo123`

**Password Storage:** Bcrypt-hashed in the `admin_users` table. Never stored in plaintext.

**Session Management:** Uses HTTP-only cookies. Login token is validated on each admin request.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (already available on cloud VPS)
- PostgreSQL (automatically provisioned on cloud VPS)
- npm or yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd leo-pizza
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and settings
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend: http://localhost:5173
   Backend: http://localhost:3000

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Start production server**
   ```bash
   npm start
   ```

## 📝 Available Scripts

```bash
npm run dev          # Start development server with hot reload
npm run build        # Build frontend (Vite) + backend (TypeScript)
npm start            # Start production server (uses dist/)
npm run deploy       # Build & start with PM2
npm run restart      # Restart PM2 process
npm run stop         # Stop PM2 process
npm run logs         # View PM2 logs
```

## 🌐 Deployment

This project is deployed on WebStack.CEO cloud platform:

### Cloud Configuration
- **Server:** Node.js on dedicated VPS
- **Database:** PostgreSQL with automatic backups
- **Process Manager:** PM2 for reliability
- **URL:** https://pizza.cloud.webstack.ceo
- **Tier:** Small (scalable to medium/large)

### Deployment Steps

1. **Push to Git**
   ```bash
   git add .
   git commit -m "Your changes"
   git push origin main
   ```

2. **Cloud Deploy** (via WebStack.CEO dashboard)
   - Click "Deploy" in the project dashboard
   - Automatically runs `npm run build` and restarts the server

3. **Verify**
   - Check app status at https://pizza.cloud.webstack.ceo
   - View logs via `npm run logs`

## 📊 Seeded Data

The database is automatically seeded with 4 menu items on first run:

1. **Margherita Pizza** — $12.99
2. **Pepperoni Pizza** — $14.99
3. **BBQ Chicken Pizza** — $15.99
4. **Garlic Bread** — $4.99

All items have AI-generated images.

## 🎨 Customization

### Adding New Menu Items

1. Go to **Admin Dashboard** (https://pizza.cloud.webstack.ceo/admin)
2. Click "Menu Manager"
3. Fill in item details (name, description, price, category)
4. Upload or generate image
5. Click "Add Item"

### Updating Business Info

Edit the following files:
- `src/js/main.js` — Contact info, hours
- `src/css/styles.css` — Colors, branding
- `src/index.html` — Business name, descriptions

## 🐛 Troubleshooting

### Server won't start

```bash
# Check logs
npm run logs

# Verify database connection
echo $DATABASE_URL

# Rebuild and restart
npm run build
npm run restart
```

### Database errors

```bash
# Check database status in cloud dashboard
# Or verify connection string in .env
```

### Cart not saving

Ensure browser cookies are enabled. Cart data is stored in `localStorage`.

## 📚 Additional Documentation

- [Architecture Guide](ARCHITECTURE.md) — System design and modules
- [API Documentation](API.md) — Detailed endpoint reference
- [Database Schema](DATABASE.md) — Complete database design
- [Admin Guide](ADMIN.md) — Using the admin panel
- [Contributing Guidelines](CONTRIBUTING.md) — Development workflow

## 📄 License

Private project. All rights reserved to Leo's Pizza Place.

## 👥 Team

- **Developer:** WebStackCEO Builder
- **Client:** Leo's Pizza Place

## 💬 Support

For issues or questions:
1. Check [Troubleshooting](README.md#-troubleshooting) section
2. Review [API Documentation](API.md)
3. Check server logs: `npm run logs`
4. Contact project maintainer

---

**Last Updated:** 2026-03-18  
**Version:** 1.0.0
