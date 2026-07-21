import { Routes } from '@angular/router';
import { OrderPage } from './order-page/order-page';
import { CreateOrderPage } from './create-order-page/create-order-page';

export const routes: Routes = [
  {
    path: '',
    component: CreateOrderPage
  },
  {
    path: 'orders',
    component: OrderPage
  }
];
