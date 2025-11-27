import { CodeExample } from '../components/ui/CodeExampleModal';

// Stack Code Examples
export const stackCodeExamples: CodeExample[] = [
  {
    language: 'typescript',
    filename: 'Stack.ts',
    code: `class Stack<T> {
  private items: T[] = [];
  private capacity: number;

  constructor(capacity: number = 10) {
    this.capacity = capacity;
  }

  // Push: Agregar elemento al tope - O(1)
  push(element: T): boolean {
    if (this.isFull()) {
      console.log("Stack overflow!");
      return false;
    }
    this.items.push(element);
    return true;
  }

  // Pop: Eliminar y retornar elemento del tope - O(1)
  pop(): T | undefined {
    if (this.isEmpty()) {
      console.log("Stack underflow!");
      return undefined;
    }
    return this.items.pop();
  }

  // Peek: Ver elemento del tope sin eliminarlo - O(1)
  peek(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items[this.items.length - 1];
  }

  // Verificar si está vacía - O(1)
  isEmpty(): boolean {
    return this.items.length === 0;
  }

  // Verificar si está llena - O(1)
  isFull(): boolean {
    return this.items.length >= this.capacity;
  }

  // Obtener tamaño actual - O(1)
  size(): number {
    return this.items.length;
  }

  // Limpiar la pila - O(1)
  clear(): void {
    this.items = [];
  }
}

// Ejemplo de uso
const stack = new Stack<number>(5);
stack.push(10);
stack.push(20);
stack.push(30);
console.log(stack.peek());  // 30
console.log(stack.pop());   // 30
console.log(stack.size());  // 2`,
  },
  {
    language: 'python',
    filename: 'stack.py',
    code: `class Stack:
    """Implementación de Pila usando lista de Python"""
    
    def __init__(self, capacity=10):
        self.items = []
        self.capacity = capacity
    
    def push(self, element):
        """Agregar elemento al tope - O(1)"""
        if self.is_full():
            print("Stack overflow!")
            return False
        self.items.append(element)
        return True
    
    def pop(self):
        """Eliminar y retornar elemento del tope - O(1)"""
        if self.is_empty():
            print("Stack underflow!")
            return None
        return self.items.pop()
    
    def peek(self):
        """Ver elemento del tope sin eliminarlo - O(1)"""
        if self.is_empty():
            return None
        return self.items[-1]
    
    def is_empty(self):
        """Verificar si está vacía - O(1)"""
        return len(self.items) == 0
    
    def is_full(self):
        """Verificar si está llena - O(1)"""
        return len(self.items) >= self.capacity
    
    def size(self):
        """Obtener tamaño actual - O(1)"""
        return len(self.items)
    
    def clear(self):
        """Limpiar la pila - O(1)"""
        self.items = []

# Ejemplo de uso
stack = Stack(5)
stack.push(10)
stack.push(20)
stack.push(30)
print(stack.peek())  # 30
print(stack.pop())   # 30
print(stack.size())  # 2`,
  },
  {
    language: 'java',
    filename: 'Stack.java',
    code: `public class Stack<T> {
    private Object[] items;
    private int top;
    private int capacity;
    
    public Stack(int capacity) {
        this.capacity = capacity;
        this.items = new Object[capacity];
        this.top = -1;
    }
    
    // Push: Agregar elemento al tope - O(1)
    public boolean push(T element) {
        if (isFull()) {
            System.out.println("Stack overflow!");
            return false;
        }
        items[++top] = element;
        return true;
    }
    
    // Pop: Eliminar y retornar elemento del tope - O(1)
    @SuppressWarnings("unchecked")
    public T pop() {
        if (isEmpty()) {
            System.out.println("Stack underflow!");
            return null;
        }
        T element = (T) items[top];
        items[top--] = null;
        return element;
    }
    
    // Peek: Ver elemento del tope sin eliminarlo - O(1)
    @SuppressWarnings("unchecked")
    public T peek() {
        if (isEmpty()) {
            return null;
        }
        return (T) items[top];
    }
    
    // Verificar si está vacía - O(1)
    public boolean isEmpty() {
        return top == -1;
    }
    
    // Verificar si está llena - O(1)
    public boolean isFull() {
        return top == capacity - 1;
    }
    
    // Obtener tamaño actual - O(1)
    public int size() {
        return top + 1;
    }
    
    // Limpiar la pila - O(1)
    public void clear() {
        top = -1;
        for (int i = 0; i < capacity; i++) {
            items[i] = null;
        }
    }
    
    // Ejemplo de uso
    public static void main(String[] args) {
        Stack<Integer> stack = new Stack<>(5);
        stack.push(10);
        stack.push(20);
        stack.push(30);
        System.out.println(stack.peek());  // 30
        System.out.println(stack.pop());   // 30
        System.out.println(stack.size());  // 2
    }
}`,
  },
  {
    language: 'cpp',
    filename: 'Stack.cpp',
    code: `#include <iostream>
#include <vector>
using namespace std;

template <typename T>
class Stack {
private:
    vector<T> items;
    int capacity;
    
public:
    Stack(int cap = 10) : capacity(cap) {}
    
    // Push: Agregar elemento al tope - O(1)
    bool push(T element) {
        if (isFull()) {
            cout << "Stack overflow!" << endl;
            return false;
        }
        items.push_back(element);
        return true;
    }
    
    // Pop: Eliminar y retornar elemento del tope - O(1)
    T pop() {
        if (isEmpty()) {
            cout << "Stack underflow!" << endl;
            throw runtime_error("Stack is empty");
        }
        T element = items.back();
        items.pop_back();
        return element;
    }
    
    // Peek: Ver elemento del tope sin eliminarlo - O(1)
    T peek() {
        if (isEmpty()) {
            throw runtime_error("Stack is empty");
        }
        return items.back();
    }
    
    // Verificar si está vacía - O(1)
    bool isEmpty() {
        return items.empty();
    }
    
    // Verificar si está llena - O(1)
    bool isFull() {
        return items.size() >= capacity;
    }
    
    // Obtener tamaño actual - O(1)
    int size() {
        return items.size();
    }
    
    // Limpiar la pila - O(1)
    void clear() {
        items.clear();
    }
};

// Ejemplo de uso
int main() {
    Stack<int> stack(5);
    stack.push(10);
    stack.push(20);
    stack.push(30);
    cout << stack.peek() << endl;  // 30
    cout << stack.pop() << endl;   // 30
    cout << stack.size() << endl;  // 2
    return 0;
}`,
  },
];

// Queue Code Examples
export const queueCodeExamples: CodeExample[] = [
  {
    language: 'typescript',
    filename: 'Queue.ts',
    code: `class Queue<T> {
  private items: T[] = [];
  private capacity: number;

  constructor(capacity: number = 10) {
    this.capacity = capacity;
  }

  // Enqueue: Agregar elemento al final - O(1)
  enqueue(element: T): boolean {
    if (this.isFull()) {
      console.log("Queue is full!");
      return false;
    }
    this.items.push(element);
    return true;
  }

  // Dequeue: Eliminar y retornar primer elemento - O(n) con shift
  // Para O(1), usar implementación circular o con índices
  dequeue(): T | undefined {
    if (this.isEmpty()) {
      console.log("Queue is empty!");
      return undefined;
    }
    return this.items.shift();
  }

  // Peek: Ver primer elemento sin eliminarlo - O(1)
  front(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items[0];
  }

  // Ver último elemento - O(1)
  rear(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  isFull(): boolean {
    return this.items.length >= this.capacity;
  }

  size(): number {
    return this.items.length;
  }

  clear(): void {
    this.items = [];
  }
}

// Ejemplo de uso
const queue = new Queue<string>(5);
queue.enqueue("A");
queue.enqueue("B");
queue.enqueue("C");
console.log(queue.front());   // "A"
console.log(queue.dequeue()); // "A"
console.log(queue.size());    // 2`,
  },
  {
    language: 'python',
    filename: 'queue.py',
    code: `from collections import deque

class Queue:
    """Implementación de Cola usando deque de Python"""
    
    def __init__(self, capacity=10):
        self.items = deque()
        self.capacity = capacity
    
    def enqueue(self, element):
        """Agregar elemento al final - O(1)"""
        if self.is_full():
            print("Queue is full!")
            return False
        self.items.append(element)
        return True
    
    def dequeue(self):
        """Eliminar y retornar primer elemento - O(1) con deque"""
        if self.is_empty():
            print("Queue is empty!")
            return None
        return self.items.popleft()
    
    def front(self):
        """Ver primer elemento sin eliminarlo - O(1)"""
        if self.is_empty():
            return None
        return self.items[0]
    
    def rear(self):
        """Ver último elemento - O(1)"""
        if self.is_empty():
            return None
        return self.items[-1]
    
    def is_empty(self):
        """Verificar si está vacía - O(1)"""
        return len(self.items) == 0
    
    def is_full(self):
        """Verificar si está llena - O(1)"""
        return len(self.items) >= self.capacity
    
    def size(self):
        """Obtener tamaño actual - O(1)"""
        return len(self.items)
    
    def clear(self):
        """Limpiar la cola - O(1)"""
        self.items.clear()

# Ejemplo de uso
queue = Queue(5)
queue.enqueue("A")
queue.enqueue("B")
queue.enqueue("C")
print(queue.front())    # "A"
print(queue.dequeue())  # "A"
print(queue.size())     # 2`,
  },
  {
    language: 'java',
    filename: 'Queue.java',
    code: `public class Queue<T> {
    private Object[] items;
    private int front;
    private int rear;
    private int size;
    private int capacity;
    
    public Queue(int capacity) {
        this.capacity = capacity;
        this.items = new Object[capacity];
        this.front = 0;
        this.rear = -1;
        this.size = 0;
    }
    
    // Enqueue: Agregar elemento al final - O(1)
    public boolean enqueue(T element) {
        if (isFull()) {
            System.out.println("Queue is full!");
            return false;
        }
        rear = (rear + 1) % capacity; // Circular
        items[rear] = element;
        size++;
        return true;
    }
    
    // Dequeue: Eliminar y retornar primer elemento - O(1)
    @SuppressWarnings("unchecked")
    public T dequeue() {
        if (isEmpty()) {
            System.out.println("Queue is empty!");
            return null;
        }
        T element = (T) items[front];
        items[front] = null;
        front = (front + 1) % capacity; // Circular
        size--;
        return element;
    }
    
    // Peek: Ver primer elemento - O(1)
    @SuppressWarnings("unchecked")
    public T front() {
        if (isEmpty()) {
            return null;
        }
        return (T) items[front];
    }
    
    public boolean isEmpty() {
        return size == 0;
    }
    
    public boolean isFull() {
        return size == capacity;
    }
    
    public int size() {
        return size;
    }
    
    public void clear() {
        front = 0;
        rear = -1;
        size = 0;
        for (int i = 0; i < capacity; i++) {
            items[i] = null;
        }
    }
    
    // Ejemplo de uso
    public static void main(String[] args) {
        Queue<String> queue = new Queue<>(5);
        queue.enqueue("A");
        queue.enqueue("B");
        queue.enqueue("C");
        System.out.println(queue.front());    // "A"
        System.out.println(queue.dequeue());  // "A"
        System.out.println(queue.size());     // 2
    }
}`,
  },
  {
    language: 'cpp',
    filename: 'Queue.cpp',
    code: `#include <iostream>
using namespace std;

template <typename T>
class Queue {
private:
    T* items;
    int front;
    int rear;
    int size;
    int capacity;
    
public:
    Queue(int cap = 10) : capacity(cap), front(0), rear(-1), size(0) {
        items = new T[capacity];
    }
    
    ~Queue() {
        delete[] items;
    }
    
    // Enqueue: Agregar elemento al final - O(1)
    bool enqueue(T element) {
        if (isFull()) {
            cout << "Queue is full!" << endl;
            return false;
        }
        rear = (rear + 1) % capacity; // Circular
        items[rear] = element;
        size++;
        return true;
    }
    
    // Dequeue: Eliminar y retornar primer elemento - O(1)
    T dequeue() {
        if (isEmpty()) {
            cout << "Queue is empty!" << endl;
            throw runtime_error("Queue is empty");
        }
        T element = items[front];
        front = (front + 1) % capacity; // Circular
        size--;
        return element;
    }
    
    // Front: Ver primer elemento - O(1)
    T getFront() {
        if (isEmpty()) {
            throw runtime_error("Queue is empty");
        }
        return items[front];
    }
    
    bool isEmpty() {
        return size == 0;
    }
    
    bool isFull() {
        return size == capacity;
    }
    
    int getSize() {
        return size;
    }
    
    void clear() {
        front = 0;
        rear = -1;
        size = 0;
    }
};

// Ejemplo de uso
int main() {
    Queue<string> queue(5);
    queue.enqueue("A");
    queue.enqueue("B");
    queue.enqueue("C");
    cout << queue.getFront() << endl;  // "A"
    cout << queue.dequeue() << endl;   // "A"
    cout << queue.getSize() << endl;   // 2
    return 0;
}`,
  },
];
