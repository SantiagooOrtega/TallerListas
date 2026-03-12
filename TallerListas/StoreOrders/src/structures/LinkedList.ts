export class ListNode<T> {
  value: T;
  next: ListNode<T> | null = null;

  constructor(value: T) {
    this.value = value;
  }
}

export class LinkedList<T> {
  private head: ListNode<T> | null = null;
  private _size: number = 0;

  append(value: T): void {
    const node = new ListNode(value);
    if (!this.head) {
      this.head = node;
    } else {
      let current = this.head;
      while (current.next) current = current.next;
      current.next = node;
    }
    this._size++;
  }

  prepend(value: T): void {
    const node = new ListNode(value);
    node.next = this.head;
    this.head = node;
    this._size++;
  }

  removeAt(index: number): T | null {
    if (index < 0 || index >= this._size) return null;
    let removed: ListNode<T>;
    if (index === 0) {
      removed = this.head!;
      this.head = this.head!.next;
    } else {
      let current = this.head!;
      for (let i = 0; i < index - 1; i++) current = current.next!;
      removed = current.next!;
      current.next = removed.next;
    }
    this._size--;
    return removed.value;
  }

  findIndex(predicate: (value: T) => boolean): number {
    let current = this.head;
    let index = 0;
    while (current) {
      if (predicate(current.value)) return index;
      current = current.next;
      index++;
    }
    return -1;
  }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }

  get size(): number {
    return this._size;
  }

  get isEmpty(): boolean {
    return this._size === 0;
  }

  get first(): T | null {
    return this.head ? this.head.value : null;
  }
}
