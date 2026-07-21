import { CurrencyPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Order } from '../models/order.model';
import { OrderApiService } from '../services/order/order-api.service';

@Component({
  selector: 'app-order-page',
  imports: [CurrencyPipe],
  templateUrl: './order-page.html',
  styleUrl: './order-page.css',
})
export class OrderPage {
  orders = signal<Order[]>([]);

  constructor(private orderService: OrderApiService) {
    this.getOrders();
  }

  getOrders() {
    this.orderService.getOrders().subscribe(res => this.orders.set(res));
  }
}
