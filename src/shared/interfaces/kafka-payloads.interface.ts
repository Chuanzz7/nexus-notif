export interface OrderPlacedPayload {
  orderId: string;
  userId: string;
  amount: number;
  currency: 'USD' | 'EUR' | 'MYR';
  timestamp: string;
}

export interface UserRegisteredPayload {
  userId: string;
  email: string;
  firstName: string;
  signupDate: string;
}
