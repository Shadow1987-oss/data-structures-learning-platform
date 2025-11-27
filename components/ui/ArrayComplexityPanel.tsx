// components/ui/ArrayComplexityPanel.tsx
'use client';

export function ArrayComplexityPanel() {
  return (
    <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg border border-purple-200 dark:border-purple-800 shadow-sm">
      <h3 className="text-sm font-semibold mb-3 text-purple-700 dark:text-purple-400">
        Complejidad Temporal - Arreglos (Arrays)
      </h3>
      
      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-purple-100 dark:bg-purple-900/40">
              <th className="border border-purple-300 dark:border-purple-700 px-2 py-1.5 text-left font-semibold text-purple-800 dark:text-purple-300">
                Operación
              </th>
              <th className="border border-purple-300 dark:border-purple-700 px-2 py-1.5 text-center font-semibold text-purple-800 dark:text-purple-300">
                Complejidad
              </th>
              <th className="border border-purple-300 dark:border-purple-700 px-2 py-1.5 text-left font-semibold text-purple-800 dark:text-purple-300">
                Notas
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-purple-200 dark:divide-purple-800">
            <tr className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300">
                Acceso (get)
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-center">
                <span className="font-mono font-bold text-green-600 dark:text-green-400">O(1)</span>
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-gray-600 dark:text-gray-400">
                Acceso directo por índice
              </td>
            </tr>
            
            <tr className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300">
                Actualizar (set)
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-center">
                <span className="font-mono font-bold text-green-600 dark:text-green-400">O(1)</span>
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-gray-600 dark:text-gray-400">
                Modificación directa
              </td>
            </tr>
            
            <tr className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300">
                Append (final)
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-center">
                <span className="font-mono font-bold text-green-600 dark:text-green-400">O(1)</span>
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-gray-600 dark:text-gray-400">
                Amortizado (puede requerir resize)
              </td>
            </tr>
            
            <tr className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300">
                Insert (índice)
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-center">
                <span className="font-mono font-bold text-orange-600 dark:text-orange-400">O(n)</span>
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-gray-600 dark:text-gray-400">
                Requiere desplazar elementos
              </td>
            </tr>
            
            <tr className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300">
                Delete (índice)
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-center">
                <span className="font-mono font-bold text-orange-600 dark:text-orange-400">O(n)</span>
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-gray-600 dark:text-gray-400">
                Requiere desplazar elementos
              </td>
            </tr>
            
            <tr className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300">
                Búsqueda Lineal
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-center">
                <span className="font-mono font-bold text-orange-600 dark:text-orange-400">O(n)</span>
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-gray-600 dark:text-gray-400">
                Recorre todos los elementos
              </td>
            </tr>
            
            <tr className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300">
                Búsqueda Binaria
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-center">
                <span className="font-mono font-bold text-yellow-600 dark:text-yellow-400">O(log n)</span>
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-gray-600 dark:text-gray-400">
                Solo si está ordenado
              </td>
            </tr>
            
            <tr className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300">
                Ordenar (Sort)
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-center">
                <span className="font-mono font-bold text-yellow-600 dark:text-yellow-400">O(n log n)</span>
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-gray-600 dark:text-gray-400">
                Quicksort/Mergesort típicamente
              </td>
            </tr>
            
            <tr className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300">
                Invertir (Reverse)
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-center">
                <span className="font-mono font-bold text-orange-600 dark:text-orange-400">O(n)</span>
              </td>
              <td className="border border-purple-200 dark:border-purple-800 px-2 py-1.5 text-gray-600 dark:text-gray-400">
                Intercambiar todos los elementos
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-3 p-2 bg-purple-100 dark:bg-purple-900/30 rounded border border-purple-300 dark:border-purple-700">
        <p className="text-xs text-purple-800 dark:text-purple-300">
          <strong>Ventaja principal:</strong> Acceso O(1) por índice gracias a memoria contigua.
        </p>
        <p className="text-xs text-purple-800 dark:text-purple-300 mt-1">
          <strong>Desventaja principal:</strong> Inserciones/eliminaciones en medio son O(n) por desplazamiento.
        </p>
      </div>
    </div>
  );
}
