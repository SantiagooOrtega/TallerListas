import { OrderService } from "./services/OrderService";

const service = new OrderService();

const order = service.createOrder([
  { id: "1", name: "Laptop Dell", quantity: 2, unitPrice: 3500000 },
  { id: "2", name: "Mouse Logitech", quantity: 5, unitPrice: 120000 },
]);

console.log("Order created:", order.id, order.displayTotal);
console.log("All orders:", service.getAllOrders().map(o => `${o.id} - ${o.status}`));
