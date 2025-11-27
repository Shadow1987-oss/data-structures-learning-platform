// lib/treeIterator.ts
// Iteradores para Árbol Binario (Pre-orden, In-orden, Post-orden, Por niveles)

import BinaryTree, { TreeNode } from './treeModel';

export enum TraversalOrder {
  PreOrder = 'preorder',
  InOrder = 'inorder',
  PostOrder = 'postorder',
  LevelOrder = 'levelorder',
}

export class TreeIterator<T> {
  private tree: BinaryTree<T>;
  private order: TraversalOrder;
  private nodes: TreeNode<T>[];
  private currentIndex: number;

  constructor(tree: BinaryTree<T>, order: TraversalOrder = TraversalOrder.InOrder) {
    this.tree = tree;
    this.order = order;
    this.nodes = [];
    this.currentIndex = -1;
    this.buildTraversal();
  }

  private buildTraversal() {
    const root = this.tree.getRoot();
    this.nodes = [];
    
    switch (this.order) {
      case TraversalOrder.PreOrder:
        this.preOrder(root);
        break;
      case TraversalOrder.InOrder:
        this.inOrder(root);
        break;
      case TraversalOrder.PostOrder:
        this.postOrder(root);
        break;
      case TraversalOrder.LevelOrder:
        this.levelOrder(root);
        break;
    }
  }

  // Pre-order traversal: Root -> Left -> Right
  private preOrder(node: TreeNode<T> | null) {
    if (!node) return;
    this.nodes.push(node);
    this.preOrder(node.left);
    this.preOrder(node.right);
  }

  // In-order traversal: Left -> Root -> Right (sorted for BST)
  private inOrder(node: TreeNode<T> | null) {
    if (!node) return;
    this.inOrder(node.left);
    this.nodes.push(node);
    this.inOrder(node.right);
  }

  // Post-order traversal: Left -> Right -> Root
  private postOrder(node: TreeNode<T> | null) {
    if (!node) return;
    this.postOrder(node.left);
    this.postOrder(node.right);
    this.nodes.push(node);
  }

  // Level-order traversal: Breadth-first
  private levelOrder(root: TreeNode<T> | null) {
    if (!root) return;
    
    const queue: TreeNode<T>[] = [root];
    
    while (queue.length > 0) {
      const node = queue.shift()!;
      this.nodes.push(node);
      
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  // Get first element
  first(): T | null {
    if (this.nodes.length === 0) return null;
    this.currentIndex = 0;
    return this.nodes[0].value;
  }

  // Get next element
  next(): T | null {
    if (this.currentIndex === -1) {
      return this.first();
    }
    
    if (this.currentIndex >= this.nodes.length - 1) {
      this.currentIndex = this.nodes.length;
      return null;
    }
    
    this.currentIndex++;
    return this.nodes[this.currentIndex].value;
  }

  // Get previous element
  prev(): T | null {
    if (this.currentIndex <= 0) {
      this.currentIndex = -1;
      return null;
    }
    
    this.currentIndex--;
    return this.nodes[this.currentIndex].value;
  }

  // Check if has next
  hasNext(): boolean {
    return this.currentIndex < this.nodes.length - 1;
  }

  // Check if has previous
  hasPrev(): boolean {
    return this.currentIndex > 0;
  }

  // Get current value
  current(): T | null {
    if (this.currentIndex < 0 || this.currentIndex >= this.nodes.length) {
      return null;
    }
    return this.nodes[this.currentIndex].value;
  }

  // Get current node
  getCurrentNode(): TreeNode<T> | null {
    if (this.currentIndex < 0 || this.currentIndex >= this.nodes.length) {
      return null;
    }
    return this.nodes[this.currentIndex];
  }

  // Get current index
  getCurrentIndex(): number {
    return this.currentIndex;
  }

  // Check if done
  isDone(): boolean {
    return this.currentIndex >= this.nodes.length;
  }

  // Reset iterator
  reset() {
    this.currentIndex = -1;
  }

  // Change traversal order
  changeOrder(newOrder: TraversalOrder) {
    this.order = newOrder;
    const currentValue = this.current();
    this.buildTraversal();
    
    // Try to find the same node in new traversal
    if (currentValue !== null) {
      const index = this.nodes.findIndex(node => node.value === currentValue);
      this.currentIndex = index !== -1 ? index : -1;
    } else {
      this.currentIndex = -1;
    }
  }

  // Get all values in current order
  getValues(): T[] {
    return this.nodes.map(node => node.value);
  }

  // Get traversal order
  getOrder(): TraversalOrder {
    return this.order;
  }

  // Get total count
  getCount(): number {
    return this.nodes.length;
  }
}

// Helper class for iterating with custom logic
export class TreeNodeIterator<T> {
  private stack: TreeNode<T>[];
  private current: TreeNode<T> | null;

  constructor(root: TreeNode<T> | null) {
    this.stack = [];
    this.current = root;
  }

  // Iterator for in-order traversal (iterative)
  *inOrderIterator(root: TreeNode<T> | null): Generator<T> {
    const stack: TreeNode<T>[] = [];
    let current = root;

    while (current || stack.length > 0) {
      while (current) {
        stack.push(current);
        current = current.left;
      }
      current = stack.pop()!;
      yield current.value;
      current = current.right;
    }
  }

  // Iterator for pre-order traversal (iterative)
  *preOrderIterator(root: TreeNode<T> | null): Generator<T> {
    if (!root) return;
    
    const stack: TreeNode<T>[] = [root];

    while (stack.length > 0) {
      const node = stack.pop()!;
      yield node.value;
      
      if (node.right) stack.push(node.right);
      if (node.left) stack.push(node.left);
    }
  }

  // Iterator for level-order traversal (iterative)
  *levelOrderIterator(root: TreeNode<T> | null): Generator<T> {
    if (!root) return;
    
    const queue: TreeNode<T>[] = [root];

    while (queue.length > 0) {
      const node = queue.shift()!;
      yield node.value;
      
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
}
