export type FoodItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: string;
};

export type CartItem = FoodItem & {
  quantity: number;
};

export type CustomerInfo = {
  name: string;
  phone: string;
  email: string;
};

export type RootStackParamList = {
  Menu: undefined;
  Checkout: undefined;
  Success: { orderId: string };
};
