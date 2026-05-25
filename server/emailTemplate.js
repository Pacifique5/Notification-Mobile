export function buildEmailHtml({ orderId, customer, items, totalPrice }) {
  const itemRows = items
    .map(
      (item) => `
      <tr>
        <td style="padding:14px 16px;border-bottom:1px solid #f1f5f9;">
          <table cellpadding="0" cellspacing="0"><tr>
            <td style="font-size:28px;padding-right:12px;vertical-align:middle;">${item.emoji}</td>
            <td style="vertical-align:middle;">
              <div style="font-size:15px;font-weight:600;color:#0f172a;">${item.name}</div>
              <div style="font-size:12px;color:#94a3b8;margin-top:2px;">Qty ${item.quantity}</div>
            </td>
          </tr></table>
        </td>
        <td align="right" style="padding:14px 16px;border-bottom:1px solid #f1f5f9;font-size:15px;font-weight:700;color:#0f172a;">
          $${(item.price * item.quantity).toFixed(2)}
        </td>
      </tr>`
    )
    .join('');

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Order ${orderId}</title>
</head>
<body style="margin:0;padding:0;background:#f4f6fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6fb;padding:32px 16px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 12px 40px rgba(15,23,42,0.1);">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#FF6B35 0%,#FF8E53 50%,#FFB347 100%);padding:36px 32px;text-align:center;">
            <div style="font-size:40px;line-height:1;margin-bottom:12px;">🍽️</div>
            <div style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.85);margin-bottom:8px;">Food App</div>
            <h1 style="margin:0;font-size:26px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">Order Confirmed!</h1>
            <p style="margin:12px 0 0;font-size:15px;color:rgba(255,255,255,0.92);line-height:1.5;">Thank you, ${customer.name} — we're preparing your order.</p>
          </td>
        </tr>

        <!-- Order ID badge -->
        <tr>
          <td style="padding:28px 32px 0;text-align:center;">
            <div style="display:inline-block;background:#fff4e6;border:1px solid #ffd4b8;border-radius:12px;padding:12px 24px;">
              <div style="font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#e85a24;margin-bottom:4px;">Order ID</div>
              <div style="font-size:22px;font-weight:800;color:#FF6B35;letter-spacing:0.5px;">${orderId}</div>
            </div>
          </td>
        </tr>

        <!-- Customer details -->
        <tr>
          <td style="padding:24px 32px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border-radius:14px;border:1px solid #e2e8f0;">
              <tr>
                <td style="padding:16px 20px;width:50%;border-right:1px solid #e2e8f0;">
                  <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#94a3b8;margin-bottom:4px;">Phone</div>
                  <div style="font-size:14px;font-weight:600;color:#0f172a;">${customer.phone}</div>
                </td>
                <td style="padding:16px 20px;">
                  <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#94a3b8;margin-bottom:4px;">Email</div>
                  <div style="font-size:14px;font-weight:600;color:#0f172a;">${customer.email}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Items -->
        <tr>
          <td style="padding:0 32px 8px;">
            <h2 style="margin:0 0 12px;font-size:16px;font-weight:800;color:#0f172a;">Your items</h2>
            <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
              <thead>
                <tr style="background:#f8fafc;">
                  <th align="left" style="padding:12px 16px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#94a3b8;">Item</th>
                  <th align="right" style="padding:12px 16px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#94a3b8;">Price</th>
                </tr>
              </thead>
              <tbody>${itemRows}</tbody>
            </table>
          </td>
        </tr>

        <!-- Total -->
        <tr>
          <td style="padding:16px 32px 32px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding:8px 0;font-size:14px;color:#64748b;">Subtotal</td>
                <td align="right" style="padding:8px 0;font-size:14px;color:#64748b;">$${subtotal.toFixed(2)}</td>
              </tr>
              <tr>
                <td style="padding:12px 0 0;font-size:18px;font-weight:800;color:#0f172a;border-top:2px solid #e2e8f0;">Total</td>
                <td align="right" style="padding:12px 0 0;font-size:24px;font-weight:800;color:#FF6B35;border-top:2px solid #e2e8f0;">$${totalPrice.toFixed(2)}</td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#0f172a;padding:28px 32px;text-align:center;">
            <p style="margin:0 0 8px;font-size:15px;font-weight:600;color:#ffffff;">We'll prepare your food shortly 🧑‍🍳</p>
            <p style="margin:0;font-size:13px;color:#94a3b8;">Questions? Reply to this email — we're happy to help.</p>
            <p style="margin:20px 0 0;font-size:12px;color:#64748b;">© Food App · Made with ❤️</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function buildEmailText({ orderId, customer, items, totalPrice }) {
  const lines = items.map(
    (item) =>
      `  ${item.emoji} ${item.name} x${item.quantity} — $${(item.price * item.quantity).toFixed(2)}`
  );

  return `🍽️ FOOD APP — Order Confirmed!

Hello ${customer.name},

Thank you for your order!

Order ID: ${orderId}
Phone: ${customer.phone}
Email: ${customer.email}

YOUR ITEMS:
${lines.join('\n')}

TOTAL: $${totalPrice.toFixed(2)}

We'll prepare your food shortly.

— Food App`;
}
