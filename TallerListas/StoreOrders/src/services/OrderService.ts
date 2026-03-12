import { LinkedList } from "../structures/LinkedList";
import { Order, OrderItem, OrderStatus, Actor, StatusEvent } from "../models/Order";

export class OrderService {
  private orders: LinkedList<Order> = new LinkedList();
  private nextId: number = 1000;

  createOrder(items: OrderItem[]): Order {
    const order = new Order(`ORD-${this.nextId++}`, items);
    this.logEvent(order, "PENDING_REVIEW", "SHIPPING_OFFICE", "Pedido creado");
    this.orders.append(order);
    return order;
  }

  submitForQuote(orderId: string): Order | null {
    const order = this.findById(orderId);
    if (!order || order.status !== "PENDING_REVIEW") return null;
    this.transition(order, "QUOTE_REQUESTED", "BUYER_AGENT", "RFQ enviado al comprador");
    return order;
  }

  evaluateQuoteRequest(orderId: string, needsReview: boolean): Order | null {
    const order = this.findById(orderId);
    if (!order || order.status !== "QUOTE_REQUESTED") return null;
    if (needsReview) {
      this.transition(order, "QUOTE_EVALUATION", "SUPERVISOR", "Enviado a evaluación del supervisor");
    } else {
      this.transition(order, "QUOTE_PREPARATION", "SELLER", "Enviado directo a cotización del vendedor");
    }
    return order;
  }

  supervisorApproves(orderId: string, approves: boolean): Order | null {
    const order = this.findById(orderId);
    if (!order || order.status !== "QUOTE_EVALUATION") return null;
    if (approves) {
      this.transition(order, "QUOTE_PREPARATION", "SELLER", "Supervisor aprobó — vendedor prepara cotización");
    } else {
      this.transition(order, "REJECTED", "SUPERVISOR", "Supervisor rechazó la solicitud");
    }
    return order;
  }

  prepareQuote(orderId: string, quotedPrice: number, decideToQuote: boolean): Order | null {
    const order = this.findById(orderId);
    if (!order || order.status !== "QUOTE_PREPARATION") return null;
    if (!decideToQuote) {
      this.transition(order, "REJECTED", "SELLER", "Vendedor decidió no cotizar");
      return order;
    }
    order.quotedPrice = quotedPrice;
    this.transition(order, "QUOTE_REVIEW", "BUYER_AGENT", "Cotización enviada al comprador para revisión");
    return order;
  }

  reviewQuote(orderId: string, acceptable: boolean): Order | null {
    const order = this.findById(orderId);
    if (!order || order.status !== "QUOTE_REVIEW") return null;
    if (acceptable) {
      this.transition(order, "ORDER_PREPARATION", "SELLER", "Cotización aceptada — preparando orden");
    } else {
      this.transition(order, "QUOTE_PREPARATION", "SELLER", "Cotización rechazada — vendedor revisa");
    }
    return order;
  }

  reviewOrder(orderId: string, acceptable: boolean): Order | null {
    const order = this.findById(orderId);
    if (!order || order.status !== "ORDER_PREPARATION") return null;
    if (acceptable) {
      this.transition(order, "ORDER_REVIEW", "SELLER", "Orden aceptada — procesando pago y despacho");
    } else {
      this.transition(order, "QUOTE_PREPARATION", "SELLER", "Orden rechazada — se envía cotización revisada");
    }
    return order;
  }

  fulfillOrder(orderId: string): Order | null {
    const order = this.findById(orderId);
    if (!order || order.status !== "ORDER_REVIEW") return null;
    this.transition(order, "FULFILLED", "RECEIVE_AGENT", "Orden despachada — pendiente recepción");
    return order;
  }

  receiveOrder(orderId: string): Order | null {
    const order = this.findById(orderId);
    if (!order || order.status !== "FULFILLED") return null;
    this.transition(order, "DELIVERED", "RECEIVE_AGENT", "Producto recibido conforme");
    return order;
  }

  getAllOrders(): Order[] {
    return this.orders.toArray();
  }

  getByStatus(status: OrderStatus): Order[] {
    return this.orders.toArray().filter(o => o.status === status);
  }

  findById(id: string): Order | null {
    const arr = this.orders.toArray();
    return arr.find(o => o.id === id) ?? null;
  }

  get totalOrders(): number {
    return this.orders.size;
  }

  private transition(order: Order, status: OrderStatus, actor: Actor, note: string): void {
    order.status = status;
    order.currentActor = actor;
    this.logEvent(order, status, actor, note);
  }

  private logEvent(order: Order, status: OrderStatus, actor: Actor, note: string): void {
    const event: StatusEvent = { status, actor, timestamp: new Date(), note };
    order.history.push(event);
  }
}
