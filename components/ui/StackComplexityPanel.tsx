// components/ui/StackComplexityPanel.tsx
import React from "react";
import { Card } from "./card";

export const StackComplexityPanel: React.FC = () => {
  return (
    <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50">
      <h4 className="text-sm font-semibold mb-3">
        Complejidad Temporal - Pila (Stack)
      </h4>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-white/70">
            <tr className="text-left">
              <th className="p-2 font-semibold">Operación</th>
              <th className="p-2 font-semibold">Complejidad</th>
              <th className="p-2 font-semibold">Notas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr className="hover:bg-white/50">
              <td className="p-2 font-medium">push()</td>
              <td className="p-2 font-mono text-green-600 font-bold">O(1)</td>
              <td className="p-2 text-gray-600">Insertar al final del array</td>
            </tr>
            <tr className="hover:bg-white/50">
              <td className="p-2 font-medium">pop()</td>
              <td className="p-2 font-mono text-green-600 font-bold">O(1)</td>
              <td className="p-2 text-gray-600">Remover del final del array</td>
            </tr>
            <tr className="hover:bg-white/50">
              <td className="p-2 font-medium">peek()</td>
              <td className="p-2 font-mono text-green-600 font-bold">O(1)</td>
              <td className="p-2 text-gray-600">Acceso directo al último elemento</td>
            </tr>
            <tr className="hover:bg-white/50">
              <td className="p-2 font-medium">isEmpty()</td>
              <td className="p-2 font-mono text-green-600 font-bold">O(1)</td>
              <td className="p-2 text-gray-600">Verificar tamaño</td>
            </tr>
            <tr className="hover:bg-white/50">
              <td className="p-2 font-medium">isFull()</td>
              <td className="p-2 font-mono text-green-600 font-bold">O(1)</td>
              <td className="p-2 text-gray-600">Comparar tamaño con capacidad</td>
            </tr>
            <tr className="hover:bg-white/50">
              <td className="p-2 font-medium">size()</td>
              <td className="p-2 font-mono text-green-600 font-bold">O(1)</td>
              <td className="p-2 text-gray-600">Propiedad del array</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
        <p className="text-xs text-gray-700">
          <span className="font-semibold text-blue-700">✨ Principio LIFO:</span> Last In, First Out (Último en entrar, primero en salir)
        </p>
        <p className="text-xs text-gray-600 mt-1">
          Todas las operaciones son <span className="font-mono font-bold text-green-600">O(1)</span> porque trabajamos 
          exclusivamente con el tope de la pila (final del array).
        </p>
      </div>

      <div className="mt-3 p-3 bg-amber-50 rounded-lg border-l-4 border-amber-500">
        <p className="text-xs font-semibold text-amber-700 mb-1">⚠️ Condiciones Especiales:</p>
        <ul className="text-xs text-gray-700 space-y-1">
          <li><span className="font-semibold">Overflow:</span> Intentar push() cuando la pila está llena</li>
          <li><span className="font-semibold">Underflow:</span> Intentar pop() cuando la pila está vacía</li>
        </ul>
      </div>
    </Card>
  );
};
