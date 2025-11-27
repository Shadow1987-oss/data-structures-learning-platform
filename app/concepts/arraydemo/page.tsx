// app/concepts/arraydemo/page.tsx
'use client';

import ArrayPanel from '@/components/ui/ArrayPanel';
import { Code2 } from 'lucide-react';

export default function ArrayDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-4">
            Arreglos (Arrays)
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Estructura fundamental de memoria contigua con acceso O(1) por índice.
            La base de muchas otras estructuras de datos.
          </p>
        </div>

        {/* Demo Interactivo */}
        <div className="mb-12">
          <ArrayPanel />
        </div>

        {/* Información Teórica */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Características */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-purple-200 dark:border-purple-800">
            <h2 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4">
              Características Principales
            </h2>
            <ul className="space-y-3 text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400 font-bold">✓</span>
                <span><strong>Memoria Contigua:</strong> Elementos consecutivos en memoria</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400 font-bold">✓</span>
                <span><strong>Acceso Directo:</strong> O(1) por índice usando aritmética de punteros</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400 font-bold">✓</span>
                <span><strong>Tamaño Fijo:</strong> En arrays estáticos (dinámico en listas/vectors)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400 font-bold">✓</span>
                <span><strong>Homogéneo:</strong> Todos los elementos del mismo tipo</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400 font-bold">✓</span>
                <span><strong>Cache-Friendly:</strong> Excelente localidad espacial</span>
              </li>
            </ul>
          </div>

          {/* Aplicaciones */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-pink-200 dark:border-pink-800">
            <h2 className="text-2xl font-bold text-pink-600 dark:text-pink-400 mb-4">
              Aplicaciones Reales
            </h2>
            <ul className="space-y-3 text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-pink-600 dark:text-pink-400 font-bold">→</span>
                <span><strong>Almacenamiento de datos:</strong> Calificaciones, temperaturas, sensores</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-600 dark:text-pink-400 font-bold">→</span>
                <span><strong>Implementación de estructuras:</strong> Pilas, colas, heaps, hash tables</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-600 dark:text-pink-400 font-bold">→</span>
                <span><strong>Matrices:</strong> Álgebra lineal, gráficos, ML</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-600 dark:text-pink-400 font-bold">→</span>
                <span><strong>Buffers:</strong> Audio, video, E/S</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-600 dark:text-pink-400 font-bold">→</span>
                <span><strong>Imágenes:</strong> Píxeles en formato raster</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Ejemplos de Código */}
        <div className="bg-white dark:bg-gray-800/80 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-4">
            <Code2 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
              Implementación en Diferentes Lenguajes
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* TypeScript */}
            <div>
              <h3 className="text-sm font-semibold text-purple-600 dark:text-purple-400 mb-2">TypeScript</h3>
              <pre className="bg-gray-900 dark:bg-black text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`// Declaración
const arr: number[] = [10, 20, 30];

// Acceso O(1)
console.log(arr[1]); // 20

// Inserción al final O(1)
arr.push(40);

// Inserción en medio O(n)
arr.splice(1, 0, 15); // [10,15,20,30,40]

// Búsqueda O(n)
const idx = arr.indexOf(20);

// Ordenar O(n log n)
arr.sort((a, b) => a - b);`}
              </pre>
            </div>

            {/* C++ */}
            <div>
              <h3 className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">C++</h3>
              <pre className="bg-gray-900 dark:bg-black text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`// Array estático
int arr[5] = {10, 20, 30, 40, 50};

// Acceso O(1)
cout << arr[2]; // 30

// Vector dinámico
vector<int> vec = {10, 20, 30};

// Inserción al final O(1)
vec.push_back(40);

// Inserción en medio O(n)
vec.insert(vec.begin() + 1, 15);

// Búsqueda O(n)
auto it = find(vec.begin(), vec.end(), 20);`}
              </pre>
            </div>

            {/* Python */}
            <div>
              <h3 className="text-sm font-semibold text-yellow-600 dark:text-yellow-400 mb-2">Python</h3>
              <pre className="bg-gray-900 dark:bg-black text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`# Lista (array dinámico)
arr = [10, 20, 30, 40]

# Acceso O(1)
print(arr[1])  # 20

# Inserción al final O(1)
arr.append(50)

# Inserción en medio O(n)
arr.insert(1, 15)

# Búsqueda O(n)
idx = arr.index(30)

# Ordenar O(n log n)
arr.sort()`}
              </pre>
            </div>

            {/* Java */}
            <div>
              <h3 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2">Java</h3>
              <pre className="bg-gray-900 dark:bg-black text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`// Array estático
int[] arr = {10, 20, 30, 40};

// Acceso O(1)
System.out.println(arr[1]); // 20

// ArrayList dinámico
ArrayList<Integer> list = new ArrayList<>();
list.add(10);
list.add(20);

// Inserción al final O(1)
list.add(30);

// Inserción en medio O(n)
list.add(1, 15);

// Ordenar O(n log n)
Collections.sort(list);`}
              </pre>
            </div>
          </div>
        </div>

        {/* Ventajas vs Desventajas */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800">
            <h3 className="text-xl font-bold text-green-700 dark:text-green-400 mb-3">Ventajas</h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
              <li>✓ Acceso O(1) por índice</li>
              <li>✓ Cache-friendly (localidad espacial)</li>
              <li>✓ Bajo overhead de memoria</li>
              <li>✓ Fácil de implementar e iterar</li>
              <li>✓ Soporte nativo en todos los lenguajes</li>
            </ul>
          </div>

          <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border border-red-200 dark:border-red-800">
            <h3 className="text-xl font-bold text-red-700 dark:text-red-400 mb-3">Desventajas</h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
              <li>✗ Inserciones/eliminaciones O(n) en medio</li>
              <li>✗ Tamaño fijo (en arrays estáticos)</li>
              <li>✗ Redimensionamiento costoso O(n)</li>
              <li>✗ Desperdicio de memoria si no está lleno</li>
              <li>✗ Búsqueda O(n) si no está ordenado</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
