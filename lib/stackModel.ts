// lib/stackModel.ts
// Modelo de Pila (Stack) en TypeScript
// 
// ESTRUCTURA DE DATOS: PILA (STACK)
// Principio: LIFO (Last In, First Out) - Último en entrar, primero en salir
// 
// Analogía: Pila de platos - Solo puedes sacar el plato de arriba
// 
// OPERACIONES PRINCIPALES (todas O(1)):
// - push(value): Insertar elemento en el tope
// - pop(): Remover y retornar el elemento del tope
// - peek(): Ver el elemento del tope sin removerlo
// - isEmpty(): Verificar si está vacía
// - isFull(): Verificar si está llena
//
// APLICACIONES REALES:
// - Deshacer/Rehacer en editores
// - Navegación del navegador (back/forward)
// - Evaluación de expresiones
// - Llamadas a funciones (call stack)
// - Conversión de notaciones (infix, postfix, prefix)

export type StackEvents =
  | 'pushed'
  | 'popped'
  | 'overflow'
  | 'underflow'
  | 'topChanged'
  | 'capacityChanged'
  | 'capacityExceeded';

type Listener = (payload: any) => void;

export default class Stack<T = string> {
  private capacity: number;
  private data: T[];  // Array que simula la pila (tope = final del array)
  private listeners: Map<StackEvents, Set<Listener>>;

  constructor(capacity = 8) {
    this.capacity = capacity;
    this.data = [];
    this.listeners = new Map();
  }

  // Suscribirse a eventos. Devuelve función para desuscribir.
  on(event: StackEvents, cb: Listener) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(cb);
    return () => {
      this.listeners.get(event)!.delete(cb);
    };
  }

  private emit(event: StackEvents, payload: any) {
    const set = this.listeners.get(event);
    if (!set) return;
    set.forEach(cb => {
      try {
        cb(payload);
      } catch (e) {
        // evitar romper flujo por errores en listeners
      }
    });
  }

  size() {
    return this.data.length;
  }

  isFull() {
    return this.size() >= this.capacity;
  }

  isEmpty() {
    return this.size() === 0;
  }

  getCapacity() {
    return this.capacity;
  }

  // PUSH: O(1) - Insertar en el tope de la pila
  // Agrega al FINAL del array (representando el tope)
  // Maneja OVERFLOW si la pila está llena
  push(value: T) {
    if (this.isFull()) {
      this.emit('overflow', { value, capacity: this.capacity });
      return { ok: false, reason: 'overflow' } as const;
    }
    this.data.push(value);  // ✓ Correcto: push agrega al final (tope)
    const index = this.size() - 1;
    this.emit('pushed', { value, index, size: this.size(), data: [...this.data] });
    this.emit('topChanged', { index, value });
    return { ok: true, index } as const;
  }

  // POP: O(1) - Remover y retornar el elemento del tope
  // Remueve del FINAL del array (representando el tope)
  // Maneja UNDERFLOW si la pila está vacía
  pop() {
    if (this.isEmpty()) {
      this.emit('underflow', {});
      return { ok: false, reason: 'underflow' } as const;
    }
    const value = this.data.pop() as T;  // ✓ Correcto: pop remueve del final (tope)
    this.emit('popped', { value, newSize: this.size(), data: [...this.data] });
    const newTop = this.isEmpty() ? null : { index: this.size() - 1, value: this.peek() };
    this.emit('topChanged', newTop);
    return { ok: true, value, newSize: this.size() } as const;
  }

  // PEEK: O(1) - Ver el elemento del tope sin removerlo
  peek() {
    if (this.isEmpty()) return null;
    return this.data[this.size() - 1];  // ✓ Correcto: último elemento es el tope
  }

  setCapacity(newCapacity: number) {
    this.capacity = newCapacity;
    this.emit('capacityChanged', { capacity: newCapacity });
    if (this.size() > newCapacity) {
      this.emit('capacityExceeded', { currentSize: this.size(), capacity: newCapacity });
    }
  }

  getData() {
    return [...this.data];
  }

  clear() {
    this.data = [];
    this.emit('popped', { value: null, newSize: 0, data: [] });
    this.emit('topChanged', null);
  }
}