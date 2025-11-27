// lib/linkedLists/index.ts
// Exportar todas las listas y crear enum de tipos

import { SinglyLinkedList, SinglyNode } from './SinglyLinkedList';
import { DoublyLinkedList, DoublyNode } from './DoublyLinkedList';
import { CircularLinkedList, CircularNode } from './CircularLinkedList';

export enum ListType {
  Singly = 'singly',
  Doubly = 'doubly',
  Circular = 'circular',
}

// Tipo unión de nodos
export type ListNodeType<T> = SinglyNode<T> | DoublyNode<T> | CircularNode<T>;

// Interfaz común para todas las listas
export interface ILinkedList<T> {
  insertAtHead(value: T): void;
  insertAtTail(value: T): void;
  insertAt(index: number, value: T): void;
  removeFromHead(): T | null;
  removeFromTail(): T | null;
  removeAt(index: number): T | null;
  find(value: T): number;
  get(index: number): T | null;
  reverse(): void;
  clear(): void;
  toArray(): T[];
  size(): number;
  isEmpty(): boolean;
  getHead(): any;
  getTail(): any;
}

// Factory para crear listas según el tipo
export function createLinkedList<T = string>(type: ListType): ILinkedList<T> {
  switch (type) {
    case ListType.Singly:
      return new SinglyLinkedList<T>();
    case ListType.Doubly:
      return new DoublyLinkedList<T>();
    case ListType.Circular:
      return new CircularLinkedList<T>();
    default:
      throw new Error(`Unknown list type: ${type}`);
  }
}

export {
  SinglyLinkedList,
  SinglyNode,
  DoublyLinkedList,
  DoublyNode,
  CircularLinkedList,
  CircularNode,
};
