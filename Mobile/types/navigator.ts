// types/navigator.ts
import { Flower } from './flower';
import { Order } from './order';

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Home: undefined;
  ProductDetail: { flower: Flower };
  CategoryFilter: undefined;
  CartCheckout: undefined;
  Wishlist: undefined;
  Orders: undefined;
  Profile: undefined;
  Notifications: undefined;
  DIY: undefined;
  Help: undefined;
};

export type HomeStackParamList = {
  HomeMain: undefined;
  ProductDetail: { flower: Flower };
};

export type OrdersStackParamList = {
  OrdersMain: undefined;
  OrderDetail: { order: Order };
};

export type DIYStackParamList = {
  DIYMain: undefined;
  DIYDetail: { diy: any };
};