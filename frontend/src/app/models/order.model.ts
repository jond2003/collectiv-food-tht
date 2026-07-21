import type { Product } from "./product.model";

export interface Order {
  id?: number;
  customerName: string;
  deliveryAddress: DeliveryAddress;
  deliveryDate: string;  // DD/MM/YYYY
  items: OrderItem[];
  total: number;  // 2dp
}

export interface DeliveryAddress {
  addressLine1: string;
  postcode: string;
  city: string;
}

export interface OrderItem {
  productSku: string;
  productName: string;
  quantity: number;
  itemTotal: number;  // 2dp
}
