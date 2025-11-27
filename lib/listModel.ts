// lib/listModel.ts
// Modelo de Lista Enlazada (Linked List) en TypeScript

export type ListEvents =
  | 'inserted'
  | 'removed'
  | 'cleared'
  | 'headChanged'
  | 'tailChanged';

type Listener = (payload: any) => void;

export class ListNode<T> {
  value: T;
  next: ListNode<T> | null;

  constructor(value: T) {
    this.value = value;
    this.next = null;
  }
}

export enum ListKind {
  Simple = 'simple',
  Double = 'double',
  CircularSimple = 'circular-simple',
  CircularDouble = 'circular-double',
}

export class DoubleListNode<T> {
  value: T;
  next: DoubleListNode<T> | null;
  prev: DoubleListNode<T> | null;

  constructor(value: T) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

export default class LinkedList<T = string> {
  private head: ListNode<T> | DoubleListNode<T> | null;
  private tail: ListNode<T> | DoubleListNode<T> | null;
  private _size: number;
  private kind: ListKind;
  private listeners: Map<ListEvents, Set<Listener>>;

  constructor(kind: ListKind = ListKind.Simple) {
    this.head = null;
    this.tail = null;
    this._size = 0;
    this.kind = kind;
    this.listeners = new Map();
  }

  // Suscribirse a eventos
  on(event: ListEvents, cb: Listener) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(cb);
    return () => {
      this.listeners.get(event)!.delete(cb);
    };
  }

  private emit(event: ListEvents, payload: any) {
    const set = this.listeners.get(event);
    if (!set) return;
    set.forEach(cb => {
      try {
        cb(payload);
      } catch (e) {
        console.error('Error in listener:', e);
      }
    });
  }

  size() {
    return this._size;
  }

  isEmpty() {
    return this._size === 0;
  }

  getKind() {
    return this.kind;
  }

  getHead() {
    return this.head;
  }

  getTail() {
    return this.tail;
  }

  // Insertar al inicio
  insertAtHead(value: T) {
    const isDouble = this.kind === ListKind.Double || this.kind === ListKind.CircularDouble;
    const isCircular = this.kind === ListKind.CircularSimple || this.kind === ListKind.CircularDouble;
    
    if (isDouble) {
      const newNode = new DoubleListNode(value);
      if (!this.head) {
        this.head = newNode;
        this.tail = newNode;
        if (isCircular) {
          newNode.next = newNode as any;
          newNode.prev = newNode as any;
        }
      } else {
        newNode.next = this.head as DoubleListNode<T>;
        (this.head as DoubleListNode<T>).prev = newNode;
        this.head = newNode;
        if (isCircular && this.tail) {
          (this.tail as DoubleListNode<T>).next = newNode;
          newNode.prev = this.tail as DoubleListNode<T>;
        }
      }
    } else {
      const newNode = new ListNode(value);
      if (!this.head) {
        this.head = newNode;
        this.tail = newNode;
        if (isCircular) {
          newNode.next = newNode;
        }
      } else {
        newNode.next = this.head as ListNode<T>;
        this.head = newNode;
        if (isCircular && this.tail) {
          (this.tail as ListNode<T>).next = newNode;
        }
      }
    }
    this._size++;
    this.emit('inserted', { value, position: 'head', size: this._size });
    this.emit('headChanged', { head: this.head });
  }

  // Insertar al final
  insertAtTail(value: T) {
    const isDouble = this.kind === ListKind.Double || this.kind === ListKind.CircularDouble;
    const isCircular = this.kind === ListKind.CircularSimple || this.kind === ListKind.CircularDouble;
    
    if (isDouble) {
      const newNode = new DoubleListNode(value);
      if (!this.tail) {
        this.head = newNode;
        this.tail = newNode;
        if (isCircular) {
          newNode.next = newNode as any;
          newNode.prev = newNode as any;
        }
      } else {
        (this.tail as DoubleListNode<T>).next = newNode;
        newNode.prev = this.tail as DoubleListNode<T>;
        this.tail = newNode;
        if (isCircular && this.head) {
          newNode.next = this.head as DoubleListNode<T>;
          (this.head as DoubleListNode<T>).prev = newNode;
        }
      }
    } else {
      const newNode = new ListNode(value);
      if (!this.tail) {
        this.head = newNode;
        this.tail = newNode;
        if (isCircular) {
          newNode.next = newNode;
        }
      } else {
        (this.tail as ListNode<T>).next = newNode;
        this.tail = newNode;
        if (isCircular && this.head) {
          newNode.next = this.head as ListNode<T>;
        }
      }
    }
    this._size++;
    this.emit('inserted', { value, position: 'tail', size: this._size });
    this.emit('tailChanged', { tail: this.tail });
  }

  // Insertar en posición específica
  insertAt(index: number, value: T) {
    if (index < 0 || index > this._size) {
      throw new Error('Index out of bounds');
    }
    if (index === 0) {
      this.insertAtHead(value);
      return;
    }
    if (index === this._size) {
      this.insertAtTail(value);
      return;
    }

    if (this.kind === ListKind.Double) {
      const newNode = new DoubleListNode(value);
      let current = this.head as DoubleListNode<T>;
      for (let i = 0; i < index - 1; i++) {
        current = current.next!;
      }
      newNode.next = current.next;
      newNode.prev = current;
      if (current.next) current.next.prev = newNode;
      current.next = newNode;
    } else {
      const newNode = new ListNode(value);
      let current = this.head as ListNode<T>;
      for (let i = 0; i < index - 1; i++) {
        current = current.next!;
      }
      newNode.next = current.next;
      current.next = newNode;
    }
    this._size++;
    this.emit('inserted', { value, position: index, size: this._size });
  }

  // Eliminar del inicio
  removeFromHead(): T | null {
    if (!this.head) return null;

    const isDouble = this.kind === ListKind.Double || this.kind === ListKind.CircularDouble;
    const isCircular = this.kind === ListKind.CircularSimple || this.kind === ListKind.CircularDouble;
    
    const value = this.head.value;
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      if (isDouble) {
        const h = this.head as DoubleListNode<T>;
        this.head = h.next;
        if (this.head) (this.head as DoubleListNode<T>).prev = null;
        if (isCircular && this.tail) {
          (this.tail as DoubleListNode<T>).next = this.head as DoubleListNode<T>;
          if (this.head) (this.head as DoubleListNode<T>).prev = this.tail as DoubleListNode<T>;
        }
      } else {
        this.head = (this.head as ListNode<T>).next;
        if (isCircular && this.tail) {
          (this.tail as ListNode<T>).next = this.head as ListNode<T>;
        }
      }
    }
    this._size--;
    this.emit('removed', { value, position: 'head', size: this._size });
    this.emit('headChanged', { head: this.head });
    return value;
  }

  // Eliminar del final
  removeFromTail(): T | null {
    if (!this.tail) return null;

    const isDouble = this.kind === ListKind.Double || this.kind === ListKind.CircularDouble;
    const isCircular = this.kind === ListKind.CircularSimple || this.kind === ListKind.CircularDouble;
    
    const value = this.tail.value;
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      if (isDouble) {
        const t = this.tail as DoubleListNode<T>;
        this.tail = t.prev;
        if (this.tail) (this.tail as DoubleListNode<T>).next = null;
        if (isCircular && this.head) {
          (this.tail as DoubleListNode<T>).next = this.head as DoubleListNode<T>;
          (this.head as DoubleListNode<T>).prev = this.tail as DoubleListNode<T>;
        }
      } else {
        let current = this.head as ListNode<T>;
        while (current.next !== this.tail) {
          current = current.next!;
        }
        current.next = null;
        this.tail = current;
        if (isCircular && this.head) {
          (this.tail as ListNode<T>).next = this.head as ListNode<T>;
        }
      }
    }
    this._size--;
    this.emit('removed', { value, position: 'tail', size: this._size });
    this.emit('tailChanged', { tail: this.tail });
    return value;
  }

  // Eliminar en posición específica
  removeAt(index: number): T | null {
    if (index < 0 || index >= this._size) {
      throw new Error('Index out of bounds');
    }
    if (index === 0) return this.removeFromHead();
    if (index === this._size - 1) return this.removeFromTail();

    let value: T;
    if (this.kind === ListKind.Double) {
      let current = this.head as DoubleListNode<T>;
      for (let i = 0; i < index; i++) {
        current = current.next!;
      }
      value = current.value;
      if (current.prev) current.prev.next = current.next;
      if (current.next) current.next.prev = current.prev;
    } else {
      let current = this.head as ListNode<T>;
      for (let i = 0; i < index - 1; i++) {
        current = current.next!;
      }
      value = current.next!.value;
      current.next = current.next!.next;
    }
    this._size--;
    this.emit('removed', { value, position: index, size: this._size });
    return value;
  }

  // Buscar valor
  find(value: T): number {
    const isCircular = this.kind === ListKind.CircularSimple || this.kind === ListKind.CircularDouble;
    let current = this.head;
    let index = 0;
    const maxIterations = isCircular ? this._size : this._size + 1;
    let iterations = 0;

    while (current && iterations < maxIterations) {
      if (current.value === value) return index;
      current = current.next as any;
      index++;
      iterations++;
    }
    return -1;
  }

  // Limpiar lista
  clear() {
    this.head = null;
    this.tail = null;
    this._size = 0;
    this.emit('cleared', { size: 0 });
  }

  // Obtener datos como array
  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;
    const maxIterations = this._size;
    let iterations = 0;

    while (current && iterations < maxIterations) {
      result.push(current.value);
      current = current.next as any;
      iterations++;
    }
    return result;
  }

  // Cambiar tipo de lista
  changeKind(newKind: ListKind) {
    const data = this.toArray();
    this.kind = newKind;
    this.clear();
    data.forEach(value => this.insertAtTail(value));
  }
}
