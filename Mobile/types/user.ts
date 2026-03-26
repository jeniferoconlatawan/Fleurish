// types/user.ts
export interface User {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: any; // require('../assets/profile.png')
  addresses?: Address[];
  paymentMethods?: PaymentMethod[];
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'e-wallet' | 'cod';
  provider?: string;
  last4?: string;
}