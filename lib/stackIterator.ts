// lib/stackIterator.ts
// Controlador didáctico de iterador para mostrar y recorrer una snapshot de la pila.

import Stack from "./stackModel";

export class StackIterator<T = string> {
  // snapshot de elementos en orden lógico (bottom -> top)
  public items: T[];
  public index: number; // -1 = antes del primero, 0..n-1 = elemento actual

  constructor(stack: Stack<T>) {
    // guardamos snapshot (no enlazamos a cambios posteriores)
    // En pila: data[0] = bottom, data[n-1] = top
    this.items = stack.getData();
    this.index = -1;
  }

  // mover al siguiente; retorna el item actual o null si ya terminó
  next(): T | null {
    if (this.index < this.items.length - 1) {
      this.index++;
      return this.items[this.index];
    }
    // si ya estaba al final, no avanzamos
    return null;
  }

  // mover al anterior; retorna el item actual o null si no existe
  prev(): T | null {
    if (this.index > 0) {
      this.index--;
      return this.items[this.index];
    } else if (this.index === 0) {
      // si estaba en 0 y pedimos prev, movemos a -1 (antes del primero)
      this.index = -1;
      return null;
    }
    return null;
  }

  // obtener elemento actual (null si index === -1 o fuera)
  current(): T | null {
    if (this.index >= 0 && this.index < this.items.length) return this.items[this.index];
    return null;
  }

  // reinicia el iterador (antes del primer elemento)
  reset() {
    this.index = -1;
  }

  // verificar si es el tope de la pila (útil para visualización)
  isTop(): boolean {
    return this.index === this.items.length - 1;
  }

  // verificar si es el fondo de la pila
  isBottom(): boolean {
    return this.index === 0;
  }

  // verificar si ya terminó la iteración
  isDone(): boolean {
    return this.index >= this.items.length - 1;
  }

  // verificar si hay más elementos adelante
  hasNext(): boolean {
    return this.index < this.items.length - 1;
  }

  // verificar si hay elementos atrás
  hasPrev(): boolean {
    return this.index > 0;
  }
}
