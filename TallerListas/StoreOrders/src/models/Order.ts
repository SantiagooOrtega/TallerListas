export type OrderStatus =
  | "PENDING_REVIEW"
  | "QUOTE_REQUESTED"
  | "QUOTE_EVALUATION"
  | "QUOTE_PREPARATION"
  | "QUOTE_REVIEW"
  | "ORDER_PREPARATION"
  | "ORDER_REVIEW"
  | "FULFILLED"
  | "DELIVERED"
  | "REJECTED";

export type Actor = "SHIPPING_OFFICE" | "BUYER_AGENT" | "SUPERVISOR" | "SELLER" | "RECEIVE_AGENT";

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export class Order {
  readonly id: string;
  readonly createdAt: Date;
  items: OrderItem[];
  status: OrderStatus;
  currentActor: Actor;
  quotedPrice: number | null;
  notes: string;
  history: StatusEvent[];

  constructor(id: string, items: OrderItem[]) {
    this.id = id;
    this.createdAt = new Date();
    this.items = items;
    this.status = "PENDING_REVIEW";
    this.currentActor = "SHIPPING_OFFICE";
    this.quotedPrice = null;
    this.notes = "";
    this.history = [];
  }

  get total(): number {
    return this.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  }

  get displayTotal(): string {
    return `$${this.total.toLocaleString("es-CO")}`;
  }
}

export interface StatusEvent {
  status: OrderStatus;
  actor: Actor;
  timestamp: Date;
  note: string;
}
