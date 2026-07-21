import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from '../../models/order.model';
import { API } from '../../constants/api.constants';

@Injectable({
  providedIn: 'root',
})
export class OrderApiService {
  constructor(private http: HttpClient) { }

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(API.ORDERS, { responseType: 'json', withCredentials: true });
  }

  createOrder(order: Order): Observable<any> {
    return this.http.post(API.ORDERS, order, { responseType: 'json', withCredentials: true });
  }
}
