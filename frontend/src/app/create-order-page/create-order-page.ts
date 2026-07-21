import { Component, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { DeliveryAddress, Order, OrderItem } from '../models/order.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { OrderApiService } from '../services/order/order-api.service';
import { ProductApiService } from '../services/product/product-api.service';
import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-create-order-page',
  imports: [CurrencyPipe, ReactiveFormsModule],
  templateUrl: './create-order-page.html',
  styleUrl: './create-order-page.css',
})
export class CreateOrderPage {
  products = signal<Product[]>([]);
  orderItems = signal<OrderItem[]>([]);

  createOrderForm: FormGroup;

  submitResponse = signal("");

  constructor(
    private orderService: OrderApiService,
    private productService: ProductApiService,
    private fb: FormBuilder
  ) {
    this.createOrderForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(1)]],
      deliveryAddress: this.fb.group({
        addressLine1: ['', [Validators.required, Validators.minLength(1)]],
        postcode: ['', [Validators.required, Validators.minLength(1)]],
        city: ['', [Validators.required, Validators.minLength(1)]]
      }),
      deliveryDate: ['', [Validators.required, Validators.minLength(1)]]
    });

    this.getProducts();
  }

  getProducts() {
    this.productService.getProducts().subscribe(res => this.products.set(res));
  }

  createOrder() {
    const newOrder: Order = {
      customerName: this.createOrderForm.get('customerName')?.value as string,
      deliveryAddress: this.createOrderForm.get('deliveryAddress')?.value as DeliveryAddress,
      deliveryDate: this.formatDate(new Date(this.createOrderForm.get('deliveryDate')?.value)),
      items: this.orderItems(),
      total: this.getOrderTotal()
    };

    this.orderService.createOrder(newOrder).subscribe({
      next: (createdOrder: Order) => {
        this.submitResponse.set("Order created successfully!");
      },
      error: (err: HttpErrorResponse) => {
        this.submitResponse.set(err.error.rejectReason);
      }
    });
  }

  addItem(product: Product, quantityChange: number) {
    const itemIndex = this.orderItems().findIndex(i => i.productSku === product.sku);
    let orderItem = this.orderItems()[itemIndex];
    if (itemIndex > -1) {
      orderItem.quantity = Math.max(orderItem.quantity + quantityChange, 0);
      orderItem.itemTotal = this.roundCurrency(orderItem.quantity * product.price);
      this.orderItems.update(arr => {
        if (orderItem.quantity == 0) arr.splice(itemIndex, 1);
        else arr[itemIndex] = orderItem;
        return arr;
      });
    } else {
      const quantity = Math.max(quantityChange, 0)
      if (quantity == 0) return;
      orderItem = {
        productName: product.name,
        productSku: product.sku,
        quantity: quantity,
        itemTotal: this.roundCurrency(quantity * product.price)
      }
      this.orderItems.update(arr => {
        arr.push(orderItem);
        return arr;
      });
    }
  }

  getItemQuantity(sku: string) {
    return this.orderItems().find(i => i.productSku === sku)?.quantity || 0;
  }

  getItemTotal(sku: string) {
    return this.orderItems().find(i => i.productSku === sku)?.itemTotal || 0;
  }

  getOrderTotal() {
    return this.roundCurrency(this.orderItems().reduce((p, c) => p += c.itemTotal, 0));
  }

  roundCurrency(value: number): number {
    return Number(value.toFixed(2));
  }

  formatDate(date: Date): string {
    return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
  }
}
