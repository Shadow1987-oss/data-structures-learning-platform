// lib/arrayIterator.ts
// Controlador didáctico de iterador para mostrar y recorrer una snapshot del arreglo.

import DynamicArray from "./arrayModel";

export class ArrayIterator<T = number> {
  // snapshot de elementos
  public items: T[];
  public index: number; // -1 = antes del primero, 0..n-1 = elemento actual

  constructor(array: DynamicArray<T>) {
    // guardamos snapshot (no enlazamos a cambios posteriores)
    this.items = array.getData();
    this.index = -1;
  }

  // mover al siguiente; retorna el item actual o null si ya terminó
  next(): T | null {
    if (this.index < this.items.length - 1) {
      this.index++;
      return this.items[this.index];
    }
    return null;
  }

  // mover al anterior; retorna el item actual o null si no existe
  prev(): T | null {
    if (this.index > 0) {
      this.index--;
      return this.items[this.index];
    } else if (this.index === 0) {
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

  // obtener índice actual
  getCurrentIndex(): number {
    return this.index;
  }
}
