// lib/listIterator.ts
// Iterador para Lista Enlazada

import LinkedList, { ListNode, DoubleListNode, ListKind } from './listModel';

export class ListIterator<T> {
  private list: LinkedList<T>;
  private current: ListNode<T> | DoubleListNode<T> | null;
  private index: number;
  private startNode: ListNode<T> | DoubleListNode<T> | null;
  private hasStarted: boolean;

  constructor(list: LinkedList<T>) {
    this.list = list;
    this.current = null;
    this.index = -1;
    this.startNode = list.getHead();
    this.hasStarted = false;
  }

  // Ir al primer elemento
  first(): T | null {
    this.current = this.list.getHead();
    this.index = this.current ? 0 : -1;
    this.hasStarted = true;
    return this.current ? this.current.value : null;
  }

  // Ir al siguiente elemento
  next(): T | null {
    if (!this.hasStarted) {
      return this.first();
    }

    if (!this.current) return null;

    const isCircular = this.list.getKind() === ListKind.CircularSimple || 
                       this.list.getKind() === ListKind.CircularDouble;
    const next = this.current.next;
    
    // Para listas circulares, detectar cuando hemos dado la vuelta completa
    if (isCircular) {
      if (next === this.startNode) {
        this.current = null;
        this.index = -1;
        return null;
      }
    }

    this.current = next;
    this.index = this.current ? this.index + 1 : -1;
    return this.current ? this.current.value : null;
  }

  // Ir al elemento anterior (solo para lista doblemente enlazada)
  prev(): T | null {
    const isDouble = this.list.getKind() === ListKind.Double || 
                     this.list.getKind() === ListKind.CircularDouble;
    const isCircular = this.list.getKind() === ListKind.CircularSimple || 
                       this.list.getKind() === ListKind.CircularDouble;
    
    if (!isDouble) {
      throw new Error('prev() solo está disponible para listas doblemente enlazadas');
    }

    if (!this.current) return null;

    const prev = (this.current as DoubleListNode<T>).prev;
    
    // Para listas circulares dobles
    if (isCircular) {
      if (prev === this.list.getTail()) {
        this.current = null;
        this.index = -1;
        return null;
      }
    }

    this.current = prev;
    this.index = this.current ? this.index - 1 : -1;
    return this.current ? this.current.value : null;
  }

  // Verificar si hay siguiente
  hasNext(): boolean {
    if (!this.hasStarted) return this.list.size() > 0;
    if (!this.current) return false;
    
    const isCircular = this.list.getKind() === ListKind.CircularSimple || 
                       this.list.getKind() === ListKind.CircularDouble;
    const next = this.current.next;
    if (isCircular) {
      return next !== this.startNode && next !== null;
    }
    return next !== null;
  }

  // Verificar si hay anterior (solo para lista doble)
  hasPrev(): boolean {
    const isDouble = this.list.getKind() === ListKind.Double || 
                     this.list.getKind() === ListKind.CircularDouble;
    const isCircular = this.list.getKind() === ListKind.CircularSimple || 
                       this.list.getKind() === ListKind.CircularDouble;
    
    if (!isDouble) return false;
    if (!this.current) return false;
    
    const prev = (this.current as DoubleListNode<T>).prev;
    if (isCircular) {
      return prev !== this.list.getTail() && prev !== null;
    }
    return prev !== null;
  }

  // Obtener el valor actual
  current_value(): T | null {
    return this.current ? this.current.value : null;
  }

  // Obtener el índice actual
  getCurrentIndex(): number {
    return this.index;
  }

  // Verificar si el iterador está al final
  isDone(): boolean {
    return this.current === null && this.hasStarted;
  }

  // Reiniciar el iterador
  reset(): void {
    this.current = null;
    this.index = -1;
    this.startNode = this.list.getHead();
    this.hasStarted = false;
  }

  // Obtener nodo actual (para visualización)
  getCurrentNode(): ListNode<T> | DoubleListNode<T> | null {
    return this.current;
  }
}
