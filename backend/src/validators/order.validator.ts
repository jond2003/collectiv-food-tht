import { DeliveryAddress, Order, OrderItem } from "../models/order.model";
import { Product } from "../models/product.model";
import { readOrders, readProducts } from "../data/data";

const orders = readOrders();
const products = readProducts();

interface ValidationCheck {
  valid: boolean;
  rejectReason: string;
}

export const validateOrder = (order: Order): ValidationCheck => {
  if (!isIdUnique(order.id)) {
    return { valid: false, rejectReason: `Order ID ${order.id} is not unique` };
  }
  
  if (!isDateValid(order.deliveryDate)) {
    return { valid: false, rejectReason: `${order.deliveryDate} is not a valid date in the format DD/MM/YYYY` };
  }
  
  if (!isAddressValid(order.deliveryAddress)) {
    return { valid: false, rejectReason: `Missing address field(s) - all address fields are required` };
  }

  // Validate order is not empty
  if (!isOrderLengthValid(order.items)) {
    return { valid: false, rejectReason: `An order must contain at least one item` };
  }

  let actualOrderTotal = 0;
  for (const orderItem of order.items) {
    // Validate SKU and name
    const product = getProduct(orderItem.productSku, orderItem.productName);

    if (!product) {
      return { valid: false, rejectReason: `Product ${orderItem.productSku}, ${orderItem.productName} does not exist` };
    }

    if (!isCurrencyValid(orderItem.itemTotal)) {
      return { valid: false, rejectReason: `Order item total ${orderItem.itemTotal} for ${orderItem.productName} (${orderItem.productSku}) is not to 2dp` };
    }
    if (!isItemTotalValid(product, orderItem)) {
      return {
        valid: false,
        rejectReason: `${orderItem.itemTotal} total for ${orderItem.quantity} x ${orderItem.productName} (${orderItem.productSku}) should equal ${product.price * orderItem.quantity}`
      };
    }
    actualOrderTotal += orderItem.itemTotal;
  }

  if (!isCurrencyValid(order.total)) {
      return { valid: false, rejectReason: `Order total ${order.total} is not to 2dp` };
  }

  // Validate total cost
  if (order.total != roundCurrency(actualOrderTotal)) {
      return { valid: false, rejectReason: `Order total ${order.total} should be ${actualOrderTotal}` };
  }

  return { valid: true, rejectReason: '' };
}

const roundCurrency = (value: number): number => {
  return Number(value.toFixed(2));
}

const isCurrencyValid = (value: number): boolean => {
  return value == roundCurrency(value);
}

const isIdUnique = (id: number): boolean => {
  return !orders.some(o => o.id === id);
}

// Check date is in format DD/MM/YYYY and date exists
const isDateValid = (dateString: string): boolean => {
  const parts = dateString.split("/");

  if (parts.length !== 3 || dateString.length != 10) {
    return false;
  }

  const [day, month, year] = parts.map(Number);

  if (
    !Number.isInteger(day) ||
    !Number.isInteger(month) ||
    !Number.isInteger(year)
  ) {
    return false;
  }

  const date = new Date(year!, month! - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month! - 1 &&
    date.getDate() === day
  );
}

const isAddressValid = (addr: DeliveryAddress): boolean => {
  for (const field in addr) {
    if (addr[field as keyof DeliveryAddress].trim().length == 0) {
      return false;
    }
  }
  return true;
}

const isOrderLengthValid = (orderItems: OrderItem[]): boolean => {
  return orderItems.length != 0
}

const getProduct = (sku: string, name: string): Product | undefined => {
  return products.find(p => p.sku == sku && p.name == name);
}

const isItemTotalValid = (product: Product, orderItem: OrderItem): boolean => {
  return product.price * orderItem.quantity == orderItem.itemTotal;
}
