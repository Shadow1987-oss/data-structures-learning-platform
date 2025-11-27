// lib/linkedLists/SinglyLinkedList.ts
// Lista Simplemente Enlazada (Singly Linked List) - Estándar

export class SinglyNode<T> {
  value: T;
  next: SinglyNode<T> | null;

  constructor(value: T) {
    this.value = value;
    this.next = null;
  }
}

export class SinglyLinkedList<T = string> {
  private head: SinglyNode<T> | null;
  private tail: SinglyNode<T> | null;
  private _size: number;

  constructor() {
    this.head = null;
    this.tail = null;
    this._size = 0;
  }

  // O(1) - Insertar al inicio
  insertAtHead(value: T): void {
    const newNode = new SinglyNode(value);
    
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this._size++;
  }

  // O(1) - Insertar al final (gracias al puntero tail)
  insertAtTail(value: T): void {
    const newNode = new SinglyNode(value);
    
    if (!this.tail) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this._size++;
  }

  // O(n) - Insertar en posición específica
  insertAt(index: number, value: T): void {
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

    const newNode = new SinglyNode(value);
    let current = this.head!;
    
    for (let i = 0; i < index - 1; i++) {
      current = current.next!;
    }
    
    newNode.next = current.next;
    current.next = newNode;
    this._size++;
  }

  // O(1) - Eliminar del inicio
  removeFromHead(): T | null {
    if (!this.head) return null;

    const value = this.head.value;
    
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      this.head = this.head.next;
    }
    
    this._size--;
    return value;
  }

  // O(n) - Eliminar del final (requiere recorrer hasta el penúltimo)
  removeFromTail(): T | null {
    if (!this.tail) return null;

    const value = this.tail.value;
    
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      // Necesitamos encontrar el penúltimo nodo
      let current = this.head!;
      while (current.next !== this.tail) {
        current = current.next!;
      }
      current.next = null;
      this.tail = current;
    }
    
    this._size--;
    return value;
  }

  // O(n) - Eliminar en posición específica
  removeAt(index: number): T | null {
    if (index < 0 || index >= this._size) {
      throw new Error('Index out of bounds');
    }
    
    if (index === 0) return this.removeFromHead();
    if (index === this._size - 1) return this.removeFromTail();

    let current = this.head!;
    for (let i = 0; i < index - 1; i++) {
      current = current.next!;
    }
    
    const value = current.next!.value;
    current.next = current.next!.next;
    this._size--;
    return value;
  }

  // O(n) - Buscar valor
  find(value: T): number {
    let current = this.head;
    let index = 0;

    while (current) {
      if (current.value === value) return index;
      current = current.next;
      index++;
    }
    
    return -1;
  }

  // O(n) - Acceder por índice
  get(index: number): T | null {
    if (index < 0 || index >= this._size) return null;

    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current!.next;
    }
    
    return current!.value;
  }

  // O(n) - Invertir lista
  reverse(): void {
    if (!this.head || !this.head.next) return;

    let prev: SinglyNode<T> | null = null;
    let current: SinglyNode<T> | null = this.head;
    this.tail = this.head;

    while (current) {
      const next: SinglyNode<T> | null = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    this.head = prev;
  }

  // O(1) - Limpiar lista
  clear(): void {
    this.head = null;
    this.tail = null;
    this._size = 0;
  }

  // O(n) - Convertir a array
  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;

    while (current) {
      result.push(current.value);
      current = current.next;
    }

    return result;
  }

  // Getters
  size(): number {
    return this._size;
  }

  isEmpty(): boolean {
    return this._size === 0;
  }

  getHead(): SinglyNode<T> | null {
    return this.head;
  }

  getTail(): SinglyNode<T> | null {
    return this.tail;
  }

  // Iterador simple
  *[Symbol.iterator](): Iterator<T> {
    let current = this.head;
    while (current) {
      yield current.value;
      current = current.next;
    }
  }
}
