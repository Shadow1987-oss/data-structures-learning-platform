// lib/arrayModel.ts
// Modelo de Arreglo (Array) en TypeScript
// 
// ESTRUCTURA DE DATOS: ARREGLO (ARRAY)
// Definición: Colección de elementos del mismo tipo almacenados en posiciones contiguas de memoria
// 
// CARACTERÍSTICAS:
// - Acceso aleatorio O(1) mediante índice
// - Tamaño fijo (en arrays estáticos) o dinámico (en arrays dinámicos/listas)
// - Memoria contigua: elementos consecutivos en memoria
// - Homogéneo: todos los elementos del mismo tipo
//
// OPERACIONES PRINCIPALES:
// - access(index): O(1) - Acceso directo por índice
// - search(value): O(n) - Búsqueda lineal (O(log n) si está ordenado con búsqueda binaria)
// - insert(index, value): O(n) - Requiere desplazar elementos
// - delete(index): O(n) - Requiere desplazar elementos
// - append(value): O(1) amortizado - Agregar al final
//
// APLICACIONES REALES:
// - Almacenamiento de datos homogéneos (temperaturas, calificaciones, etc.)
// - Implementación de otras estructuras (pilas, colas, heap)
// - Matrices y procesamiento de imágenes
// - Buffers y cachés

export type ArrayEvents =
  | 'inserted'
  | 'deleted'
  | 'updated'
  | 'sorted'
  | 'reversed'
  | 'cleared'
  | 'searched'
  | 'capacityChanged';

type Listener = (payload: any) => void;

export default class DynamicArray<T = number> {
  private capacity: number;
  private data: T[];
  private listeners: Map<ArrayEvents, Set<Listener>>;

  constructor(capacity = 10) {
    this.capacity = capacity;
    this.data = [];
    this.listeners = new Map();
  }

  // Suscribirse a eventos
  on(event: ArrayEvents, cb: Listener) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(cb);
    return () => {
      this.listeners.get(event)!.delete(cb);
    };
  }

  private emit(event: ArrayEvents, payload: any) {
    const set = this.listeners.get(event);
    if (!set) return;
    set.forEach(cb => {
      try {
        cb(payload);
      } catch (e) {
        // evitar romper flujo
      }
    });
  }

  // Tamaño actual
  size() {
    return this.data.length;
  }

  // Capacidad máxima
  getCapacity() {
    return this.capacity;
  }

  // Verificar si está vacío
  isEmpty() {
    return this.size() === 0;
  }

  // Verificar si está lleno
  isFull() {
    return this.size() >= this.capacity;
  }

  // ACCESS: O(1) - Acceso directo por índice
  get(index: number): T | null {
    if (index < 0 || index >= this.size()) return null;
    return this.data[index];
  }

  // UPDATE: O(1) - Actualizar valor en índice
  set(index: number, value: T): boolean {
    if (index < 0 || index >= this.size()) return false;
    const oldValue = this.data[index];
    this.data[index] = value;
    this.emit('updated', { index, value, oldValue, data: [...this.data] });
    return true;
  }

  // APPEND: O(1) amortizado - Agregar al final
  append(value: T): boolean {
    if (this.isFull()) return false;
    this.data.push(value);
    this.emit('inserted', { 
      index: this.size() - 1, 
      value, 
      operation: 'append',
      data: [...this.data] 
    });
    return true;
  }

  // INSERT: O(n) - Insertar en índice específico (requiere desplazar elementos)
  insert(index: number, value: T): boolean {
    if (this.isFull()) return false;
    if (index < 0 || index > this.size()) return false;
    
    this.data.splice(index, 0, value);
    this.emit('inserted', { 
      index, 
      value, 
      operation: 'insert',
      shifted: this.size() - index - 1, // elementos desplazados
      data: [...this.data] 
    });
    return true;
  }

  // DELETE: O(n) - Eliminar elemento en índice (requiere desplazar elementos)
  delete(index: number): T | null {
    if (index < 0 || index >= this.size()) return null;
    
    const deleted = this.data.splice(index, 1)[0];
    this.emit('deleted', { 
      index, 
      value: deleted,
      shifted: this.size() - index, // elementos desplazados
      data: [...this.data] 
    });
    return deleted;
  }

  // SEARCH: O(n) - Búsqueda lineal
  search(value: T): number {
    const index = this.data.indexOf(value);
    this.emit('searched', { 
      value, 
      found: index !== -1, 
      index: index !== -1 ? index : null,
      comparisons: index !== -1 ? index + 1 : this.size()
    });
    return index;
  }

  // BINARY SEARCH: O(log n) - Solo funciona en arreglos ordenados
  binarySearch(value: T): number {
    let left = 0;
    let right = this.size() - 1;
    let comparisons = 0;

    while (left <= right) {
      comparisons++;
      const mid = Math.floor((left + right) / 2);
      const midValue = this.data[mid];

      if (midValue === value) {
        this.emit('searched', { 
          value, 
          found: true, 
          index: mid,
          comparisons,
          algorithm: 'binary'
        });
        return mid;
      }

      if (midValue < value) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    this.emit('searched', { 
      value, 
      found: false, 
      index: null,
      comparisons,
      algorithm: 'binary'
    });
    return -1;
  }

  // SORT: O(n log n) - Ordenar el arreglo (usando quicksort nativo)
  sort(compareFn?: (a: T, b: T) => number): void {
    this.data.sort(compareFn);
    this.emit('sorted', { data: [...this.data] });
  }

  // REVERSE: O(n) - Invertir el arreglo
  reverse(): void {
    this.data.reverse();
    this.emit('reversed', { data: [...this.data] });
  }

  // CLEAR: O(1) - Limpiar el arreglo
  clear(): void {
    this.data = [];
    this.emit('cleared', { data: [] });
  }

  // Cambiar capacidad
  setCapacity(newCapacity: number): void {
    this.capacity = newCapacity;
    if (this.size() > newCapacity) {
      this.data = this.data.slice(0, newCapacity);
    }
    this.emit('capacityChanged', { 
      capacity: newCapacity, 
      data: [...this.data] 
    });
  }

  // Obtener copia de los datos
  getData(): T[] {
    return [...this.data];
  }

  // Llenar con valores aleatorios (útil para demos)
  fillRandom(count: number, min = 0, max = 100): void {
    this.data = [];
    for (let i = 0; i < Math.min(count, this.capacity); i++) {
      this.data.push((Math.floor(Math.random() * (max - min + 1)) + min) as T);
    }
    this.emit('inserted', { 
      operation: 'fillRandom',
      count: this.data.length,
      data: [...this.data] 
    });
  }
}
