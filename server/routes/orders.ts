import { Router, Request, Response } from 'express';
import pool from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', async (req: Request, res: Response): Promise<void> => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { customer_name, customer_email, customer_phone, customer_address, order_type, items, notes, subtotal, total } = req.body;
    const orderResult = await client.query(
      'INSERT INTO orders (customer_name, customer_email, customer_phone, customer_address, order_type, subtotal, total, notes) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *',
      [customer_name, customer_email || null, customer_phone || null, customer_address || null, order_type || 'delivery', subtotal, total, notes || null]
    );
    const order = orderResult.rows[0];
    for (const item of items) {
      await client.query(
        'INSERT INTO order_items (order_id, menu_item_id, item_name, item_price, quantity) VALUES ($1,$2,$3,$4,$5)',
        [order.id, item.menu_item_id, item.item_name, item.item_price, item.quantity]
      );
    }
    await client.query('COMMIT');
    res.json(order);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    client.release();
  }
});

router.get('/', requireAuth, async (_req: Request, res: Response): Promise<void> => {
  try {
    const result = await pool.query(`
      SELECT o.*,
        COALESCE(json_agg(
          json_build_object('id', oi.id, 'item_name', oi.item_name, 'item_price', oi.item_price, 'quantity', oi.quantity)
        ) FILTER (WHERE oi.id IS NOT NULL), '[]') as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `);
    res.json(result.rows);
  } catch { res.status(500).json({ error: 'Server error' }); }
});

router.put('/:id/status', requireAuth, async (req: Request, res: Response): Promise<void> => {
  try {
    const { status } = req.body;
    const result = await pool.query(
      'UPDATE orders SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING *',
      [status, req.params.id]
    );
    res.json(result.rows[0]);
  } catch { res.status(500).json({ error: 'Server error' }); }
});

export default router;
