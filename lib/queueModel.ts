// lib/queueModel.ts
// Modelo unificado de colas con soporte de iterador ([Symbol.iterator])

export enum QueueKind {
  SimpleShift = "simple-shift",
  SimpleIndex = "simple-index",
  Circular = "circular",
  Priority = "priority",
}

export interface QueueItem<T> {
  value: T;
  priority?: number;
  _flash?: boolean;
}

export interface IQueue<T> {
  kind: QueueKind;
  capacity: number;
  size(): number;
  isEmpty(): boolean;
  isFull(): boolean;
  enqueue(item: QueueItem<T>): boolean;
  dequeue(): QueueItem<T> | null;
  peekFront(): QueueItem<T> | null;
  peekRear(): QueueItem<T> | null;
  clear(): void;
  toArray(): QueueItem<T>[];
  // iterator para permitir `for (const it of queueImpl) { ... }`
  [Symbol.iterator](): Iterator<QueueItem<T>>;
}

// ---------- Cola Simple (Shift) ----------
// NOTA EDUCATIVA: Esta implementación usa shift() que es O(n)
// Es FUNCIONALMENTE correcta pero NO es la más eficiente.
// Para fines educativos, muestra la diferencia entre corrección y eficiencia.
// En producción, usar CircularQueue o SimpleIndexQueue.
export class SimpleShiftQueue<T> implements IQueue<T> {
  public kind = QueueKind.SimpleShift;
  public capacity: number;
  private items: QueueItem<T>[] = [];

  constructor(capacity: number) {
    this.capacity = capacity;
  }

  size() { return this.items.length; }
  isEmpty() { return this.size() === 0; }
  isFull() { return this.size() >= this.capacity; }

  // O(1) - Enqueue al final del array
  enqueue(item: QueueItem<T>): boolean {
    if (this.isFull()) return false;
    this.items.push(item);  // Agregar al final (rear)
    return true;
  }

  // O(n) - Dequeue desde el inicio (INEFICIENTE pero educativo)
  // shift() desplaza todos los elementos, por eso es O(n)
  dequeue(): QueueItem<T> | null {
    if (this.isEmpty()) return null;
    return this.items.shift() || null;  // Remover del inicio (front)
  }

  peekFront() { return this.items[0] || null; }
  peekRear() { return this.items[this.items.length - 1] || null; }
  clear() { this.items = []; }
  toArray() { return [...this.items]; }

  // Iterador: recorre en el orden lógico (front -> rear)
  [Symbol.iterator](): Iterator<QueueItem<T>> {
    const arr = this.toArray();
    let idx = 0;
    return {
      next(): IteratorResult<QueueItem<T>> {
        if (idx < arr.length) {
          return { value: arr[idx++], done: false };
        }
        return { value: undefined as any, done: true };
      },
    };
  }
}

// ---------- Cola Simple (Índices) ----------
// IMPLEMENTACIÓN EFICIENTE con índices front y rear
// Dequeue: O(1) - Solo incrementa el índice front
// Enqueue: O(1) amortizado - Ocasionalmente compacta O(n)
// Esta es una implementación MÁS EFICIENTE que SimpleShiftQueue
export class SimpleIndexQueue<T> implements IQueue<T> {
  public kind = QueueKind.SimpleIndex;
  public capacity: number;
  private buffer: (QueueItem<T> | undefined)[];
  private front = 0;  // Índice del primer elemento
  private rear = 0;   // Índice donde se insertará el siguiente

  constructor(capacity: number) {
    this.capacity = capacity;
    this.buffer = new Array(capacity);
  }

  size() { return this.rear - this.front; }
  isEmpty() { return this.size() === 0; }
  isFull() { return this.size() >= this.capacity; }

  // O(1) amortizado - Enqueue con compactación ocasional
  enqueue(item: QueueItem<T>): boolean {
    if (this.isFull()) return false;
    this.buffer[this.rear % this.capacity] = item;
    this.rear++;
    // Compactar si los índices están muy avanzados
    if (this.front > this.capacity / 2) {
      this.compact();
    }
    return true;
  }

  // O(1) - Dequeue solo incrementa el índice (MUY EFICIENTE)
  dequeue(): QueueItem<T> | null {
    if (this.isEmpty()) return null;
    const idx = this.front % this.capacity;
    const item = this.buffer[idx] || null;
    this.buffer[idx] = undefined;  // Limpiar referencia
    this.front++;  // Mover front (O(1)!)
    return item;
  }

  peekFront(): QueueItem<T> | null {
    if (this.isEmpty()) return null;
    return this.buffer[this.front % this.capacity] || null;
  }

  peekRear(): QueueItem<T> | null {
    if (this.isEmpty()) return null;
    const idx = (this.rear - 1) % this.capacity;
    return this.buffer[(idx + this.capacity) % this.capacity] || null;
  }

  clear() {
    this.buffer = new Array(this.capacity);
    this.front = 0;
    this.rear = 0;
  }

  toArray(): QueueItem<T>[] {
    const out: QueueItem<T>[] = [];
    for (let i = this.front; i < this.rear; i++) {
      const val = this.buffer[i % this.capacity];
      if (val) out.push(val);
    }
    return out;
  }

  private compact() {
    const arr = this.toArray();
    this.buffer = new Array(this.capacity);
    for (let i = 0; i < arr.length; i++) {
      this.buffer[i] = arr[i];
    }
    this.front = 0;
    this.rear = arr.length;
  }

  // Iterador: recorre del front al rear (orden lógico)
  [Symbol.iterator](): Iterator<QueueItem<T>> {
    const arr = this.toArray();
    let idx = 0;
    return {
      next(): IteratorResult<QueueItem<T>> {
        if (idx < arr.length) {
          return { value: arr[idx++], done: false };
        }
        return { value: undefined as any, done: true };
      },
    };
  }

  // helper para la visualización física
  getRawBuffer() { return [...this.buffer]; }
  getFrontIndex() { return this.front % this.capacity; }
  getRearIndex() { return this.rear % this.capacity; }
}

// ---------- Cola Circular ----------
// IMPLEMENTACIÓN ÓPTIMA según teoría de estructuras de datos
// Enqueue: O(1) - Inserción directa con wrap-around
// Dequeue: O(1) - Eliminación directa con wrap-around
// Usa operador módulo (%) para crear efecto circular
// Esta es la implementación IDEAL para colas de tamaño fijo
export class CircularQueue<T> implements IQueue<T> {
  public kind = QueueKind.Circular;
  public capacity: number;
  private buffer: (QueueItem<T> | undefined)[];
  private head = 0;   // Frente de la cola (dequeue aquí)
  private tail = 0;   // Final de la cola (enqueue aquí)
  private count = 0;  // Número de elementos (para distinguir lleno/vacío)

  constructor(capacity: number) {
    this.capacity = capacity;
    this.buffer = new Array(capacity);
  }

  size() { return this.count; }
  isEmpty() { return this.count === 0; }
  isFull() { return this.count === this.capacity; }

  // O(1) - Enqueue con wrap-around circular
  enqueue(item: QueueItem<T>): boolean {
    if (this.isFull()) return false;
    this.buffer[this.tail] = item;
    this.tail = (this.tail + 1) % this.capacity;  // Wrap-around
    this.count++;
    return true;
  }

  // O(1) - Dequeue con wrap-around circular (ÓPTIMO)
  dequeue(): QueueItem<T> | null {
    if (this.isEmpty()) return null;
    const item = this.buffer[this.head] || null;
    this.buffer[this.head] = undefined;  // Limpiar referencia
    this.head = (this.head + 1) % this.capacity;  // Wrap-around
    this.count--;
    return item;
  }

  peekFront(): QueueItem<T> | null {
    if (this.isEmpty()) return null;
    return this.buffer[this.head] || null;
  }

  peekRear(): QueueItem<T> | null {
    if (this.isEmpty()) return null;
    const idx = (this.tail - 1 + this.capacity) % this.capacity;
    return this.buffer[idx] || null;
  }

  clear() {
    this.buffer = new Array(this.capacity);
    this.head = 0;
    this.tail = 0;
    this.count = 0;
  }

  toArray(): QueueItem<T>[] {
    const out: QueueItem<T>[] = [];
    for (let i = 0; i < this.count; i++) {
      const idx = (this.head + i) % this.capacity;
      const val = this.buffer[idx];
      if (val) out.push(val);
    }
    return out;
  }

  // Iterador: recorre desde head hacia tail (orden lógico)
  [Symbol.iterator](): Iterator<QueueItem<T>> {
    const arr = this.toArray();
    let idx = 0;
    return {
      next(): IteratorResult<QueueItem<T>> {
        if (idx < arr.length) {
          return { value: arr[idx++], done: false };
        }
        return { value: undefined as any, done: true };
      },
    };
  }

  getHeadIndex() { return this.head; }
  getTailIndex() { return this.tail; }
  getRawBuffer() { return [...this.buffer]; }
}

// ---------- Cola de prioridad (Min/Max Heap) ----------
// IMPLEMENTACIÓN con Binary Heap (montículo binario)
// Enqueue: O(log n) - Inserción con bubble-up
// Dequeue: O(log n) - Extracción de raíz con bubble-down
// Según teoría: Priority Queue se implementa con heap para eficiencia
// Permite acceso rápido al elemento de mayor/menor prioridad
export interface HeapSwapEvent {
  from: number;
  to: number;
  after: QueueItem<any>[];
}

export class PriorityQueue<T> implements IQueue<T> {
  public kind = QueueKind.Priority;
  public capacity: number;
  private heap: QueueItem<T>[] = [];  // Array que representa el heap
  private isMinMode: boolean;  // true: Min-Heap, false: Max-Heap
  private swapEvents: HeapSwapEvent[] = [];  // Para visualización

  constructor(capacity: number, isMinMode = true) {
    this.capacity = capacity;
    this.isMinMode = isMinMode;
  }

  setMode(isMin: boolean) {
    if (this.isMinMode !== isMin) {
      this.isMinMode = isMin;
      this.heapify();
    }
  }

  size() { return this.heap.length; }
  isEmpty() { return this.size() === 0; }
  isFull() { return this.size() >= this.capacity; }
  isMin() { return this.isMinMode; }

  enqueue(item: QueueItem<T>): boolean {
    if (this.isFull()) return false;
    if (item.priority === undefined) {
      item.priority = this.size();
    }
    this.heap.push(item);
    this.bubbleUp(this.heap.length - 1);
    return true;
  }

  dequeue(): QueueItem<T> | null {
    if (this.isEmpty()) return null;
    const top = this.heap[0];
    const last = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.bubbleDown(0);
    }
    return top;
  }

  peekFront(): QueueItem<T> | null {
    return this.heap[0] || null;
  }

  peekRear(): QueueItem<T> | null {
    if (this.isEmpty()) return null;
    let candidate = this.heap[0];
    for (const item of this.heap) {
      if ((item.priority ?? 0) > (candidate.priority ?? 0)) candidate = item;
    }
    return candidate;
  }

  clear() {
    this.heap = [];
    this.swapEvents = [];
  }

  toArray(): QueueItem<T>[] {
    return [...this.heap].sort((a, b) =>
      this.isMinMode ? a.priority! - b.priority! : b.priority! - a.priority!
    );
  }

  getHeapArray() { return [...this.heap]; }
  getSwapEvents(): HeapSwapEvent[] {
    const events = [...this.swapEvents];
    this.swapEvents = [];
    return events;
  }

  // Iterador: recorre el orden lógico (según prioridad)
  [Symbol.iterator](): Iterator<QueueItem<T>> {
    const arr = this.toArray();
    let idx = 0;
    return {
      next(): IteratorResult<QueueItem<T>> {
        if (idx < arr.length) {
          return { value: arr[idx++], done: false };
        }
        return { value: undefined as any, done: true };
      },
    };
  }

  private compare(a: number, b: number) {
    return this.isMinMode ? a < b : a > b;
  }

  private bubbleUp(index: number) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.compare(this.heap[index].priority!, this.heap[parent].priority!)) {
        this.registerSwap(index, parent);
        [this.heap[index], this.heap[parent]] = [this.heap[parent], this.heap[index]];
        index = parent;
      } else break;
    }
  }

  private bubbleDown(index: number) {
    const length = this.heap.length;
    while (true) {
      const left = 2 * index + 1;
      const right = 2 * index + 2;
      let selected = index;

      if (left < length && this.compare(this.heap[left].priority!, this.heap[selected].priority!)) {
        selected = left;
      }
      if (right < length && this.compare(this.heap[right].priority!, this.heap[selected].priority!)) {
        selected = right;
      }
      if (selected !== index) {
        this.registerSwap(index, selected);
        [this.heap[index], this.heap[selected]] = [this.heap[selected], this.heap[index]];
        index = selected;
      } else break;
    }
  }

  private heapify() {
    for (let i = Math.floor(this.heap.length / 2); i >= 0; i--) {
      this.bubbleDown(i);
    }
  }

  private registerSwap(from: number, to: number) {
    this.swapEvents.push({
      from,
      to,
      after: this.getHeapArray(),
    });
  }
}