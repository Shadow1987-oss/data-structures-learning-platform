// lib/linkedLists/CircularLinkedList.ts
// Lista Circular (Circular Linked List) - Estándar
// El último nodo apunta al primero, formando un ciclo

export class CircularNode<T> {
  value: T;
  next: CircularNode<T> | null;

  constructor(value: T) {
    this.value = value;
    this.next = null;
  }
}

export class CircularLinkedList<T = string> {
  private tail: CircularNode<T> | null; // Guardamos tail para acceso O(1) al head (tail.next)
  private _size: number;

  constructor() {
    this.tail = null;
    this._size = 0;
  }

  // O(1) - Insertar al inicio
  insertAtHead(value: T): void {
    const newNode = new CircularNode(value);
    
    if (!this.tail) {
      // Lista vacía: el nodo apunta a sí mismo
      newNode.next = newNode;
      this.tail = newNode;
    } else {
      // Insertar entre tail y head (tail.next)
      newNode.next = this.tail.next;
      this.tail.next = newNode;
    }
    this._size++;
  }

  // O(1) - Insertar al final
  insertAtTail(value: T): void {
    const newNode = new CircularNode(value);
    
    if (!this.tail) {
      // Lista vacía: el nodo apunta a sí mismo
      newNode.next = newNode;
      this.tail = newNode;
    } else {
      // Insertar después del tail y actualizar tail
      newNode.next = this.tail.next;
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

    const newNode = new CircularNode(value);
    let current = this.tail!.next!; // head
    
    for (let i = 0; i < index - 1; i++) {
      current = current.next!;
    }
    
    newNode.next = current.next;
    current.next = newNode;
    this._size++;
  }

  // O(1) - Eliminar del inicio
  removeFromHead(): T | null {
    if (!this.tail) return null;

    const head = this.tail.next!;
    const value = head.value;
    
    if (head === this.tail) {
      // Solo hay un nodo
      this.tail = null;
    } else {
      // Saltear el head
      this.tail.next = head.next;
    }
    
    this._size--;
    return value;
  }

  // O(n) - Eliminar del final (necesitamos encontrar el penúltimo)
  removeFromTail(): T | null {
    if (!this.tail) return null;

    const value = this.tail.value;
    
    if (this.tail.next === this.tail) {
      // Solo hay un nodo
      this.tail = null;
    } else {
      // Encontrar el penúltimo nodo
      let current = this.tail.next!;
      while (current.next !== this.tail) {
        current = current.next!;
      }
      current.next = this.tail.next;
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

    let current = this.tail!.next!; // head
    for (let i = 0; i < index - 1; i++) {
      current = current.next!;
    }
    
    const value = current.next!.value;
    current.next = current.next!.next;
    this._size--;
    return value;
  }

  // O(n) - Buscar valor (detenerse después de una vuelta completa)
  find(value: T): number {
    if (!this.tail) return -1;

    let current = this.tail.next!; // head
    let index = 0;

    do {
      if (current.value === value) return index;
      current = current.next!;
      index++;
    } while (current !== this.tail.next && index < this._size);
    
    return -1;
  }

  // O(n) - Acceder por índice
  get(index: number): T | null {
    if (index < 0 || index >= this._size || !this.tail) return null;

    let current = this.tail.next!; // head
    for (let i = 0; i < index; i++) {
      current = current.next!;
    }
    
    return current.value;
  }

  // O(n) - Invertir lista circular
  reverse(): void {
    if (!this.tail || this.tail.next === this.tail) return;

    let prev = this.tail;
    let current = this.tail.next!; // head original
    const head = current;

    do {
      const next = current.next!;
      current.next = prev;
      prev = current;
      current = next;
    } while (current !== head);

    this.tail = head;
  }

  // O(1) - Limpiar lista
  clear(): void {
    this.tail = null;
    this._size = 0;
  }

  // O(n) - Convertir a array
  toArray(): T[] {
    if (!this.tail) return [];

    const result: T[] = [];
    let current = this.tail.next!; // head

    do {
      result.push(current.value);
      current = current.next!;
    } while (current !== this.tail.next && result.length < this._size);

    return result;
  }

  // Getters
  size(): number {
    return this._size;
  }

  isEmpty(): boolean {
    return this._size === 0;
  }

  getHead(): CircularNode<T> | null {
    return this.tail ? this.tail.next : null;
  }

  getTail(): CircularNode<T> | null {
    return this.tail;
  }

  // Iterador (detener después de una vuelta completa)
  *[Symbol.iterator](): Iterator<T> {
    if (!this.tail) return;

    let current = this.tail.next!;
    let count = 0;

    do {
      yield current.value;
      current = current.next!;
      count++;
    } while (current !== this.tail.next && count < this._size);
  }

  // Método útil: rotar la lista (mover head al final)
  rotate(): void {
    if (!this.tail || this.tail.next === this.tail) return;
    this.tail = this.tail.next!;
  }
}
