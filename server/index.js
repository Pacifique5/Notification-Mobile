import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import nodemailer from 'nodemailer';
import { buildEmailHtml, buildEmailText } from './emailTemplate.js';

const app = express();
const PORT = process.env.PORT || 3001;

const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.SMTP_USER || '';
const SMTP_PASS = process.env.SMTP_PASS || '';
const SMTP_FROM_NAME = process.env.SMTP_FROM_NAME || 'Food Order App';

function isSmtpConfigured() {
  const user = SMTP_USER.trim();
  return (
    Boolean(user && SMTP_PASS) &&
    user !== 'YOUR_GMAIL@gmail.com' &&
    !user.startsWith('YOUR_GMAIL')
  );
}

function createTransporter() {
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

function generateOrderId() {
  return `ORD-${Date.now().toString(36).toUpperCase()}`;
}

function formatOrderSummary(items) {
  return items
    .map(
      (item) =>
        `${item.emoji} ${item.name} x${item.quantity} — $${(item.price * item.quantity).toFixed(2)}`
    )
    .join('\n');
}

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    smtpConfigured: isSmtpConfigured(),
  });
});

app.post('/api/order', async (req, res) => {
  if (!isSmtpConfigured()) {
    return res.status(500).json({
      error: 'SMTP not configured. Copy server/.env.example to server/.env',
    });
  }

  const { customer, items, totalPrice } = req.body ?? {};

  if (!customer?.name?.trim() || !customer?.phone?.trim() || !customer?.email?.trim()) {
    return res.status(400).json({ error: 'Name, phone, and email are required' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one item' });
  }

  const orderId = generateOrderId();
  const orderSummary = formatOrderSummary(items);

  try {
    const transporter = createTransporter();

    await transporter.sendMail({
      from: `"${SMTP_FROM_NAME}" <${SMTP_USER}>`,
      to: customer.email.trim(),
      replyTo: customer.email.trim(),
      subject: `🍽️ Order confirmed — ${orderId} | Food App`,
      text: buildEmailText({
        orderId,
        customer: {
          name: customer.name.trim(),
          phone: customer.phone.trim(),
          email: customer.email.trim(),
        },
        items,
        totalPrice: Number(totalPrice),
      }),
      html: buildEmailHtml({
        orderId,
        customer: {
          name: customer.name.trim(),
          phone: customer.phone.trim(),
          email: customer.email.trim(),
        },
        items,
        totalPrice: Number(totalPrice),
      }),
    });

    res.json({ orderId });
  } catch (err) {
    console.error('SMTP send failed:', err);
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to send email',
    });
  }
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Food Order SMTP server running on http://0.0.0.0:${PORT}`);
  if (!isSmtpConfigured()) {
    console.warn('Warning: SMTP_USER or SMTP_PASS missing in server/.env');
  }
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(
      `Port ${PORT} is already in use. Stop the other process or run: npm start`
    );
  } else {
    console.error('Server error:', err.message);
  }
  process.exit(1);
});
