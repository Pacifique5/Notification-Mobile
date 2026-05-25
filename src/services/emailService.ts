import { CartItem, CustomerInfo } from '../types';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

export function isEmailConfigured(): boolean {
  return Boolean(API_URL);
}

export async function sendOrderConfirmation(
  customer: CustomerInfo,
  items: CartItem[],
  totalPrice: number
): Promise<string> {
  if (!isEmailConfigured()) {
    throw new Error(
      'API URL not configured. Set EXPO_PUBLIC_API_URL in .env (use your PC LAN IP when testing on a phone).'
    );
  }

  const response = await fetch(`${API_URL}/api/order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customer,
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        emoji: item.emoji,
        price: item.price,
        quantity: item.quantity,
      })),
      totalPrice,
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      typeof data.error === 'string' ? data.error : 'Failed to send confirmation email'
    );
  }

  if (!data.orderId) {
    throw new Error('Server did not return an order ID');
  }

  return data.orderId;
}
