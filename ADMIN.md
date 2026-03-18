# Admin Panel Guide

## Overview

The Admin Dashboard is a web-based interface for managing orders and menu items. Access it at:

```
https://pizza.cloud.webstack.ceo/admin
```

## Login

### Default Credentials

- **Username:** `admin`
- **Password:** `leo123`

### First Time Login

1. Navigate to https://pizza.cloud.webstack.ceo/admin
2. Enter username and password
3. Click "Login"
4. If credentials are correct, you'll be redirected to the admin dashboard

### Session Management

- Sessions persist while the browser is open
- Closing the browser will log you out
- Logout button available in the top-right corner

## Dashboard Overview

The admin dashboard has two main sections:

### 1. Order Management

View and manage all customer orders in real-time.

**Features:**
- List all orders with customer names, totals, and status
- Filter orders by status (pending, confirmed, preparing, ready, delivered, cancelled)
- View detailed order information (items, delivery address, notes)
- Update order status
- Cancel orders

### 2. Menu Manager

Create, edit, and manage menu items available for customers.

**Features:**
- View all menu items with prices and availability
- Add new items
- Edit existing items
- Upload custom images
- Toggle item availability
- Delete items

---

## Order Management

### Viewing Orders

1. Click **"Orders"** in the admin menu
2. A list of all orders appears with these columns:
   - **Order ID** — Unique order identifier
   - **Customer Name** — Who placed the order
   - **Total** — Order amount in USD
   - **Status** — Current state
   - **Type** — Delivery or Pickup
   - **Created** — Order date/time

### Order Status Workflow

```
pending
   ↓
confirmed (customer paid/confirmed)
   ↓
preparing (kitchen is making it)
   ↓
ready (ready for pickup/delivery)
   ↓
delivered (customer received it)
   ↓
[END]
```

Or at any stage:
```
Cancelled (customer cancelled or restaurant denied)
```

### Updating Order Status

1. Click on an order in the list
2. A detail panel appears showing:
   - Customer name, email, phone
   - Delivery address (if delivery)
   - Order items (pizza name, quantity)
   - Current status
   - Special notes
3. Click **"Status"** dropdown
4. Select new status from:
   - Pending
   - Confirmed
   - Preparing
   - Ready
   - Delivered
   - Cancelled
5. Click **"Save"**
6. Status updates immediately

### Cancelling Orders

1. Click on the order to view details
2. Click **"Cancel Order"** button (red button)
3. Confirm the cancellation in the popup
4. Order status changes to "Cancelled"

### Order Details

Each order shows:

| Field | Description |
|-------|-------------|
| **Order ID** | Unique identifier (e.g., #42) |
| **Customer Name** | Full name entered at checkout |
| **Email** | Contact email (may be empty) |
| **Phone** | Contact phone (may be empty) |
| **Type** | Delivery or Pickup |
| **Address** | Delivery address (empty for pickup) |
| **Items** | List of pizzas/items with qty |
| **Total** | Order total in USD |
| **Notes** | Special instructions ("no onions", etc.) |
| **Status** | Current order state |
| **Ordered** | Date & time of order creation |
| **Updated** | Last status change time |

---

## Menu Manager

### Viewing Menu Items

1. Click **"Menu"** in the admin menu
2. A grid of all menu items appears with:
   - Item image
   - Item name
   - Price
   - Category
   - Availability (checkbox)

### Adding a New Item

1. Click **"Add New Item"** button (+ icon)
2. A form appears with fields:
   - **Name** — Item name (required)
   - **Description** — Optional details
   - **Price** — USD amount (required)
   - **Category** — Pizza, Sides, Beverages, etc.
   - **Image** — Upload or generate
   - **Available** — Toggle if item is available
3. Fill in the details
4. Click **"Add Item"**
5. Item appears in the menu list

### Image Upload

**Options:**

1. **Upload Custom Image**
   - Click "Choose File"
   - Select image from computer (JPG, PNG)
   - Image is automatically compressed and converted to WebP
   - File size limit: 5 MB

2. **Generate Image with AI** (recommended)
   - Click "Generate Image"
   - Describe the item (e.g., "delicious pepperoni pizza with fresh basil")
   - AI generates a professional-looking image
   - Takes ~5-10 seconds

**Supported Formats:**
- JPEG
- PNG
- WebP

**Best Practices:**
- Use high-quality images (at least 400x400 px)
- Show the food clearly
- Use consistent lighting and background
- Avoid blurry or low-contrast images

### Editing Menu Items

1. Click on an item in the menu grid
2. Click **"Edit"** button
3. Modify any fields:
   - Name, description, price, category
   - Upload new image
   - Change availability
4. Click **"Save Changes"**
5. Item updates immediately

### Deleting Menu Items

1. Click on an item in the menu grid
2. Click **"Delete"** button (red button)
3. Confirm deletion in popup
4. Item is removed from menu

**Note:** You cannot delete items that are in pending/active orders.

### Toggling Availability

1. Click on a menu item
2. Click the **"Available"** checkbox
3. Unchecked = item is hidden from customer menu
4. Checked = item appears in customer menu
5. Changes apply immediately

**Use Case:** Temporarily hide items when out of stock, without deleting them.

---

## Analytics & Reports

### Order Statistics

The dashboard shows:

- **Total Orders Today** — Number of orders received today
- **Revenue Today** — Total sales for today
- **Pending Orders** — Count of orders awaiting action
- **Popular Items** — Top-selling pizzas this month

### Exporting Data

Currently no built-in export. To export order data:

1. Use the cloud database tools to run SQL queries
2. Export to CSV using database client (TablePlus, pgAdmin)

**Example query to export monthly orders:**
```sql
SELECT 
  o.id, o.customer_name, o.total_amount, o.status, o.created_at,
  m.name, oi.quantity
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
JOIN menu_items m ON oi.menu_item_id = m.id
WHERE o.created_at > NOW() - INTERVAL '30 days'
ORDER BY o.created_at DESC;
```

---

## Best Practices

### Order Management

1. **Check orders frequently** — Monitor new orders in real-time
2. **Update status promptly** — Change from "Pending" to "Confirmed" quickly
3. **Set realistic "Ready" time** — Only mark as ready when truly prepared
4. **Keep notes** — Read customer special requests (allergies, preferences)
5. **Communicate delays** — Call customer if order will be late

### Menu Management

1. **Use clear names** — Avoid vague descriptions
2. **Accurate pricing** — Keep prices in sync with POS system
3. **Quality images** — Use professional photos or AI generation
4. **Update regularly** — Add seasonal items, remove discontinued ones
5. **Categorize items** — Organize by type for easy browsing
6. **Track inventory** — Disable items when out of stock

---

## Troubleshooting

### Can't Login

**Problem:** "Incorrect username or password"

**Solution:**
1. Check caps lock is OFF
2. Verify username is exactly `admin`
3. Verify password is exactly `leo123`
4. Try refreshing the page
5. Clear browser cookies and try again

If still failing, contact server administrator.

### Orders Not Showing

**Problem:** Dashboard is empty, no orders appear

**Solution:**
1. Check if you've actually received orders (customers placed orders?)
2. Try refreshing the page
3. Check server logs for database errors
4. Verify database connection via cloud dashboard

### Image Upload Failed

**Problem:** "Error uploading image" message

**Solution:**
1. Check file size is under 5 MB
2. Ensure file is JPG, PNG, or WebP format
3. Try a different image file
4. If AI generation fails, upload a manual image instead
5. Check server logs for detailed error

### Can't Update Order Status

**Problem:** Status change doesn't save

**Solution:**
1. Try selecting the status again
2. Try a different status first (to confirm button works)
3. Refresh the page and try again
4. Check server logs for errors
5. Verify database is accessible

### Menu Item Won't Delete

**Problem:** "Cannot delete item" error

**Solution:**
The item may be in a pending or active order. You can:
1. Mark it as unavailable instead (uncheck "Available")
2. Wait for old orders to be completed/delivered
3. Contact server admin to force delete

---

## Security Notes

### Password Security

- Change the default password `leo123` immediately
- Use a strong password (12+ characters, mixed case, numbers, symbols)
- Never share your login credentials
- Log out before leaving the computer

### Data Access

- Admin panel shows all customer information (names, addresses, phones)
- Keep this information confidential
- Comply with local privacy laws (GDPR, CCPA, etc.)

### Account Management

To change admin password:

1. Contact server administrator
2. Admin password is hashed in database — cannot be viewed
3. Password can only be reset by database admin via SQL:
   ```sql
   -- Admin runs this on server
   UPDATE admin_users 
   SET password_hash = -- new bcrypt hash here
   WHERE username = 'admin';
   ```

---

## Keyboard Shortcuts

Currently no keyboard shortcuts implemented. Future versions may include:

- `Ctrl+S` — Save changes
- `Escape` — Close dialogs
- `/` — Open search

---

## Mobile Access

The admin panel is optimized for desktop browsers but can be accessed on mobile:

1. Navigate to https://pizza.cloud.webstack.ceo/admin on mobile browser
2. Login as usual
3. Touch screen controls work, but interface is not fully responsive
4. Recommended: Use desktop for better experience

---

## Features Roadmap

Upcoming admin features (not yet implemented):

- [ ] Multi-user admin accounts
- [ ] Role-based permissions (manager, cashier, cook)
- [ ] Email notifications to customers
- [ ] SMS alerts for order status
- [ ] Print order receipts
- [ ] Daily/weekly/monthly reports
- [ ] Inventory management
- [ ] Staff scheduling
- [ ] Expense tracking
- [ ] Shift clock in/out

---

## Support & Help

For issues:

1. Check [Troubleshooting](#troubleshooting) section above
2. Review [Architecture Guide](ARCHITECTURE.md)
3. Check server logs: `npm run logs`
4. Contact project maintainer

---

**Last Updated:** 2026-03-18  
**Admin Version:** 1.0.0
