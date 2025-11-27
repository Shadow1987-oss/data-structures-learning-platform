// lib/treeModel.ts
// Modelo de Árbol Binario en TypeScript

export type TreeEvents =
  | 'inserted'
  | 'removed'
  | 'cleared'
  | 'balanced';

type Listener = (payload: any) => void;

export class TreeNode<T> {
  value: T;
  left: TreeNode<T> | null;
  right: TreeNode<T> | null;
  height: number;

  constructor(value: T) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

export enum TreeKind {
  BST = 'bst',           // Binary Search Tree
  AVL = 'avl',           // AVL Tree (auto-balanced)
  Complete = 'complete', // Complete Binary Tree
}

export default class BinaryTree<T = number> {
  private root: TreeNode<T> | null;
  private _size: number;
  private kind: TreeKind;
  private listeners: Map<TreeEvents, Set<Listener>>;
  private compareFn: (a: T, b: T) => number;

  constructor(kind: TreeKind = TreeKind.BST, compareFn?: (a: T, b: T) => number) {
    this.root = null;
    this._size = 0;
    this.kind = kind;
    this.listeners = new Map();
    
    // Default comparison function for numbers
    this.compareFn = compareFn || ((a: any, b: any) => {
      if (typeof a === 'number' && typeof b === 'number') {
        return a - b;
      }
      return String(a).localeCompare(String(b));
    });
  }

  // Event handling
  on(event: TreeEvents, cb: Listener) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(cb);
    return () => {
      this.listeners.get(event)!.delete(cb);
    };
  }

  private emit(event: TreeEvents, payload: any) {
    const set = this.listeners.get(event);
    if (!set) return;
    set.forEach(cb => {
      try {
        cb(payload);
      } catch (e) {
        console.error('Error in listener:', e);
      }
    });
  }

  size() {
    return this._size;
  }

  isEmpty() {
    return this._size === 0;
  }

  getRoot() {
    return this.root;
  }

  getKind() {
    return this.kind;
  }

  // Insert methods based on tree kind
  insert(value: T) {
    switch (this.kind) {
      case TreeKind.BST:
        this.root = this.insertBST(this.root, value);
        break;
      case TreeKind.AVL:
        this.root = this.insertAVL(this.root, value);
        break;
      case TreeKind.Complete:
        this.insertComplete(value);
        break;
    }
    this._size++;
    this.emit('inserted', { value, size: this._size });
  }

  // Binary Search Tree insertion
  private insertBST(node: TreeNode<T> | null, value: T): TreeNode<T> {
    if (!node) return new TreeNode(value);
    
    const cmp = this.compareFn(value, node.value);
    if (cmp < 0) {
      node.left = this.insertBST(node.left, value);
    } else if (cmp > 0) {
      node.right = this.insertBST(node.right, value);
    }
    // If equal, we can choose to ignore or insert to right
    
    return node;
  }

  // AVL Tree insertion (with auto-balancing)
  private insertAVL(node: TreeNode<T> | null, value: T): TreeNode<T> {
    if (!node) return new TreeNode(value);
    
    const cmp = this.compareFn(value, node.value);
    if (cmp < 0) {
      node.left = this.insertAVL(node.left, value);
    } else if (cmp > 0) {
      node.right = this.insertAVL(node.right, value);
    } else {
      return node; // Duplicate values not allowed in AVL
    }

    // Update height
    node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));

    // Get balance factor
    const balance = this.getBalance(node);

    // Left Left Case
    if (balance > 1 && node.left && this.compareFn(value, node.left.value) < 0) {
      return this.rotateRight(node);
    }

    // Right Right Case
    if (balance < -1 && node.right && this.compareFn(value, node.right.value) > 0) {
      return this.rotateLeft(node);
    }

    // Left Right Case
    if (balance > 1 && node.left && this.compareFn(value, node.left.value) > 0) {
      node.left = this.rotateLeft(node.left);
      return this.rotateRight(node);
    }

    // Right Left Case
    if (balance < -1 && node.right && this.compareFn(value, node.right.value) < 0) {
      node.right = this.rotateRight(node.right);
      return this.rotateLeft(node);
    }

    return node;
  }

  // Complete Binary Tree insertion (level-order)
  private insertComplete(value: T) {
    const newNode = new TreeNode(value);
    
    if (!this.root) {
      this.root = newNode;
      return;
    }

    // Use queue for level-order insertion
    const queue: TreeNode<T>[] = [this.root];
    
    while (queue.length > 0) {
      const current = queue.shift()!;
      
      if (!current.left) {
        current.left = newNode;
        return;
      } else {
        queue.push(current.left);
      }
      
      if (!current.right) {
        current.right = newNode;
        return;
      } else {
        queue.push(current.right);
      }
    }
  }

  // Helper functions for AVL
  private getHeight(node: TreeNode<T> | null): number {
    return node ? node.height : 0;
  }

  private getBalance(node: TreeNode<T> | null): number {
    return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
  }

  private rotateRight(y: TreeNode<T>): TreeNode<T> {
    const x = y.left!;
    const T2 = x.right;

    x.right = y;
    y.left = T2;

    y.height = 1 + Math.max(this.getHeight(y.left), this.getHeight(y.right));
    x.height = 1 + Math.max(this.getHeight(x.left), this.getHeight(x.right));

    return x;
  }

  private rotateLeft(x: TreeNode<T>): TreeNode<T> {
    const y = x.right!;
    const T2 = y.left;

    y.left = x;
    x.right = T2;

    x.height = 1 + Math.max(this.getHeight(x.left), this.getHeight(x.right));
    y.height = 1 + Math.max(this.getHeight(y.left), this.getHeight(y.right));

    return y;
  }

  // Search
  search(value: T): TreeNode<T> | null {
    return this.searchNode(this.root, value);
  }

  private searchNode(node: TreeNode<T> | null, value: T): TreeNode<T> | null {
    if (!node) return null;
    
    const cmp = this.compareFn(value, node.value);
    if (cmp === 0) return node;
    if (cmp < 0) return this.searchNode(node.left, value);
    return this.searchNode(node.right, value);
  }

  // Delete (simplified for BST)
  delete(value: T) {
    const initialSize = this._size;
    this.root = this.deleteNode(this.root, value);
    if (this._size < initialSize) {
      this.emit('removed', { value, size: this._size });
    }
  }

  private deleteNode(node: TreeNode<T> | null, value: T): TreeNode<T> | null {
    if (!node) return null;

    const cmp = this.compareFn(value, node.value);
    
    if (cmp < 0) {
      node.left = this.deleteNode(node.left, value);
    } else if (cmp > 0) {
      node.right = this.deleteNode(node.right, value);
    } else {
      // Node found
      this._size--;
      
      // Case 1: No children
      if (!node.left && !node.right) return null;
      
      // Case 2: One child
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      
      // Case 3: Two children
      const minRight = this.findMin(node.right);
      node.value = minRight.value;
      node.right = this.deleteNode(node.right, minRight.value);
    }
    
    // Re-balance if AVL
    if (this.kind === TreeKind.AVL && node) {
      node.height = 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
      const balance = this.getBalance(node);
      
      // Left heavy
      if (balance > 1) {
        if (this.getBalance(node.left) >= 0) {
          return this.rotateRight(node);
        } else {
          node.left = this.rotateLeft(node.left!);
          return this.rotateRight(node);
        }
      }
      
      // Right heavy
      if (balance < -1) {
        if (this.getBalance(node.right) <= 0) {
          return this.rotateLeft(node);
        } else {
          node.right = this.rotateRight(node.right!);
          return this.rotateLeft(node);
        }
      }
    }
    
    return node;
  }

  private findMin(node: TreeNode<T>): TreeNode<T> {
    while (node.left) node = node.left;
    return node;
  }

  // Clear tree
  clear() {
    this.root = null;
    this._size = 0;
    this.emit('cleared', { size: 0 });
  }

  // Get tree height
  getTreeHeight(): number {
    return this.calculateHeight(this.root);
  }

  private calculateHeight(node: TreeNode<T> | null): number {
    if (!node) return 0;
    return 1 + Math.max(
      this.calculateHeight(node.left),
      this.calculateHeight(node.right)
    );
  }

  // Change tree kind
  changeKind(newKind: TreeKind) {
    const values = this.inorderArray();
    this.kind = newKind;
    this.clear();
    values.forEach(value => this.insert(value));
    this.emit('balanced', { kind: newKind });
  }

  // Get inorder array
  private inorderArray(): T[] {
    const result: T[] = [];
    this.inorderTraversal(this.root, result);
    return result;
  }

  private inorderTraversal(node: TreeNode<T> | null, result: T[]) {
    if (!node) return;
    this.inorderTraversal(node.left, result);
    result.push(node.value);
    this.inorderTraversal(node.right, result);
  }
}
