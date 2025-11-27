// lib/linkedLists/DoublyLinkedList.ts
// Lista Doblemente Enlazada (Doubly Linked List) - Estándar

export class DoublyNode<T> {
  value: T;
  next: DoublyNode<T> | null;
  prev: DoublyNode<T> | null;

  constructor(value: T) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

export class DoublyLinkedList<T = string> {
  private head: DoublyNode<T> | null;
  private tail: DoublyNode<T> | null;
  private _size: number;

  constructor() {
    this.head = null;
    this.tail = null;
    this._size = 0;
  }

  // O(1) - Insertar al inicio
  insertAtHead(value: T): void {
    const newNode = new DoublyNode(value);
    
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this._size++;
  }

  // O(1) - Insertar al final
  insertAtTail(value: T): void {
    const newNode = new DoublyNode(value);
    
    if (!this.tail) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.prev = this.tail;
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

    const newNode = new DoublyNode(value);
    
    // Optimización: buscar desde el lado más cercano
    let current: DoublyNode<T>;
    if (index < this._size / 2) {
      // Buscar desde el inicio
      current = this.head!;
      for (let i = 0; i < index; i++) {
        current = current.next!;
      }
    } else {
      // Buscar desde el final
      current = this.tail!;
      for (let i = this._size - 1; i > index; i--) {
        current = current.prev!;
      }
    }

    newNode.next = current;
    newNode.prev = current.prev;
    
    if (current.prev) {
      current.prev.next = newNode;
    }
    current.prev = newNode;
    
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
      this.head = this.head.next!;
      this.head.prev = null;
    }
    
    this._size--;
    return value;
  }

  // O(1) - Eliminar del final (ventaja de lista doble)
  removeFromTail(): T | null {
    if (!this.tail) return null;

    const value = this.tail.value;
    
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      this.tail = this.tail.prev!;
      this.tail.next = null;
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

    // Optimización: buscar desde el lado más cercano
    let current: DoublyNode<T>;
    if (index < this._size / 2) {
      current = this.head!;
      for (let i = 0; i < index; i++) {
        current = current.next!;
      }
    } else {
      current = this.tail!;
      for (let i = this._size - 1; i > index; i--) {
        current = current.prev!;
      }
    }

    const value = current.value;
    
    if (current.prev) {
      current.prev.next = current.next;
    }
    if (current.next) {
      current.next.prev = current.prev;
    }
    
    this._size--;
    return value;
  }

  // O(n) - Buscar valor (puede buscar desde ambos extremos)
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

  // O(n) - Buscar desde el final
  findFromEnd(value: T): number {
    let current = this.tail;
    let index = this._size - 1;

    while (current) {
      if (current.value === value) return index;
      current = current.prev;
      index--;
    }
    
    return -1;
  }

  // O(n) - Acceder por índice
  get(index: number): T | null {
    if (index < 0 || index >= this._size) return null;

    let current: DoublyNode<T>;
    
    // Optimización: buscar desde el lado más cercano
    if (index < this._size / 2) {
      current = this.head!;
      for (let i = 0; i < index; i++) {
        current = current.next!;
      }
    } else {
      current = this.tail!;
      for (let i = this._size - 1; i > index; i--) {
        current = current.prev!;
      }
    }
    
    return current.value;
  }

  // O(1) - Invertir lista (solo intercambiamos punteros)
  reverse(): void {
    if (!this.head || !this.head.next) return;

    let current: DoublyNode<T> | null = this.head;
    let temp: DoublyNode<T> | null = null;

    // Intercambiar next y prev para todos los nodos
    while (current) {
      temp = current.prev;
      current.prev = current.next;
      current.next = temp;
      current = current.prev; // Avanzar (era current.next antes del swap)
    }

    // Intercambiar head y tail
    temp = this.head;
    this.head = this.tail;
    this.tail = temp;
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

  // O(n) - Convertir a array en reversa
  toArrayReverse(): T[] {
    const result: T[] = [];
    let current = this.tail;

    while (current) {
      result.push(current.value);
      current = current.prev;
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

  getHead(): DoublyNode<T> | null {
    return this.head;
  }

  getTail(): DoublyNode<T> | null {
    return this.tail;
  }

  // Iterador hacia adelante
  *[Symbol.iterator](): Iterator<T> {
    let current = this.head;
    while (current) {
      yield current.value;
      current = current.next;
    }
  }

  // Iterador hacia atrás
  *reverseIterator(): Iterator<T> {
    let current = this.tail;
    while (current) {
      yield current.value;
      current = current.prev;
    }
  }
}
