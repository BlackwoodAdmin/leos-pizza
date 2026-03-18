import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const { Pool } = pg;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(100) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS menu_items (
      id SERIAL PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      description TEXT,
      price DECIMAL(10,2) NOT NULL,
      category VARCHAR(100) NOT NULL DEFAULT 'Pizza',
      image_url VARCHAR(500),
      available BOOLEAN DEFAULT true,
      created_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      customer_name VARCHAR(200) NOT NULL,
      customer_email VARCHAR(200),
      customer_phone VARCHAR(50),
      customer_address TEXT,
      order_type VARCHAR(20) DEFAULT 'delivery',
      status VARCHAR(50) DEFAULT 'pending',
      subtotal DECIMAL(10,2) NOT NULL,
      total DECIMAL(10,2) NOT NULL,
      notes TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id SERIAL PRIMARY KEY,
      order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
      menu_item_id INTEGER,
      item_name VARCHAR(200) NOT NULL,
      item_price DECIMAL(10,2) NOT NULL,
      quantity INTEGER NOT NULL
    );
  `);

  const bcrypt = await import('bcryptjs');

  const adminExists = await pool.query('SELECT id FROM admin_users WHERE username = $1', ['admin']);
  if (adminExists.rows.length === 0) {
    const hash = await bcrypt.default.hash('leo123', 10);
    await pool.query('INSERT INTO admin_users (username, password_hash) VALUES ($1, $2)', ['admin', hash]);
    console.log('Admin user created: admin / leo123');
  }

  const menuCount = await pool.query('SELECT COUNT(*) FROM menu_items');
  if (parseInt(menuCount.rows[0].count) === 0) {
    await pool.query(`
      INSERT INTO menu_items (name, description, price, category, image_url, available) VALUES
      ('Margherita Pizza', 'Classic tomato sauce, fresh mozzarella, and fragrant basil leaves on a hand-tossed golden crust', 14.99, 'Pizza', '/professional-food-photography-of-a-classic-margherita-pizza-with-fresh.webp', true),
      ('Pepperoni Pizza', 'Loaded with premium thick-cut pepperoni, melted mozzarella, and our signature slow-cooked tomato sauce', 16.99, 'Pizza', '/professional-food-photography-of-a-loaded-pepperoni-pizza-with-thick-cut.webp', true),
      ('BBQ Chicken Pizza', 'Smoky BBQ sauce, tender grilled chicken, red onions, green peppers, and bubbling mozzarella cheese', 17.99, 'Pizza', '/professional-food-photography-of-a-bbq-chicken-pizza-with-grilled-chicken.webp', true),
      ('Garlic Bread', 'Golden-toasted artisan bread with our house herb butter and roasted garlic — perfect for sharing', 5.99, 'Sides', '/professional-food-photography-of-golden-crispy-garlic-bread-with-herb-butter.webp', true)
    `);
    console.log('Menu seeded with 4 items');
  }
}

export default pool;
