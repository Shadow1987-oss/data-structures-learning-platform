// components/ui/TreeComplexityPanel.tsx
import React from "react";
import { TreeKind } from "../../lib/treeModel";
import { Card } from "./card";

interface Props {
  kind: TreeKind;
}

export const TreeComplexityPanel: React.FC<Props> = ({ kind }) => {
  const operations = getComplexityData(kind);
  const treeName = getTreeName(kind);
  const educationalNote = getEducationalNote(kind);

  return (
    <Card className="p-4 bg-gradient-to-br from-green-50 to-teal-50">
      <h4 className="text-sm font-semibold mb-3">
        Complejidad Temporal - {treeName}
      </h4>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-white/70 dark:bg-gray-700/70">
            <tr className="text-left">
              <th className="p-2 font-semibold text-gray-900 dark:text-gray-100">Operación</th>
              <th className="p-2 font-semibold text-gray-900 dark:text-gray-100">Complejidad</th>
              <th className="p-2 font-semibold text-gray-900 dark:text-gray-100">Notas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {operations.map((op) => (
              <tr key={op.operation} className="hover:bg-white/50 dark:hover:bg-gray-700/50">
                <td className="p-2 font-medium text-gray-900 dark:text-gray-100">{op.operation}</td>
                <td className={`p-2 font-mono ${getComplexityColor(op.complexity)}`}>
                  {op.complexity}
                </td>
                <td className="p-2 text-gray-600 dark:text-gray-400">{op.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {educationalNote && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <p className="text-xs text-gray-700">
            <span className="font-semibold text-blue-700">📚 Nota Educativa:</span> {educationalNote}
          </p>
        </div>
      )}

      <div className="mt-3 p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
        <p className="text-xs font-semibold text-purple-700 mb-2">🌳 Recorridos de Árboles (Traversals):</p>
        <ul className="text-xs text-gray-700 space-y-1">
          <li><span className="font-semibold">PreOrder:</span> Raíz → Izquierda → Derecha</li>
          <li><span className="font-semibold">InOrder:</span> Izquierda → Raíz → Derecha (orden ascendente en BST)</li>
          <li><span className="font-semibold">PostOrder:</span> Izquierda → Derecha → Raíz</li>
          <li><span className="font-semibold">LevelOrder:</span> Por niveles (BFS), usa cola</li>
        </ul>
        <p className="text-xs text-gray-600 mt-2">Todos los recorridos son <span className="font-mono font-bold text-cyan-600">O(n)</span> - visitan cada nodo exactamente una vez.</p>
      </div>
    </Card>
  );
};

function getTreeName(kind: TreeKind): string {
  switch (kind) {
    case TreeKind.BST:
      return "Árbol Binario de Búsqueda (BST)";
    case TreeKind.AVL:
      return "Árbol AVL (Auto-balanceado)";
    case TreeKind.Complete:
      return "Árbol Binario Completo";
    default:
      return "Árbol Binario";
  }
}

function getComplexityColor(complexity: string): string {
  if (complexity === "O(1)") return "text-green-600 font-bold";
  if (complexity === "O(log n)") return "text-cyan-600 font-bold";
  if (complexity.includes("promedio")) return "text-blue-600";
  if (complexity === "O(n)") return "text-yellow-600 font-bold";
  return "text-gray-700";
}

interface Operation {
  operation: string;
  complexity: string;
  notes: string;
}

function getComplexityData(kind: TreeKind): Operation[] {
  switch (kind) {
    case TreeKind.BST:
      return [
        {
          operation: "Insertar",
          complexity: "O(log n) promedio",
          notes: "Comparar y descender por el árbol",
        },
        {
          operation: "Insertar (peor caso)",
          complexity: "O(n)",
          notes: "⚠️ Si el árbol está desbalanceado (como lista)",
        },
        {
          operation: "Buscar",
          complexity: "O(log n) promedio",
          notes: "Descarta mitad del árbol en cada paso",
        },
        {
          operation: "Buscar (peor caso)",
          complexity: "O(n)",
          notes: "Árbol degenerado en lista enlazada",
        },
        {
          operation: "Eliminar",
          complexity: "O(log n) promedio",
          notes: "Buscar + reorganizar subárboles",
        },
        {
          operation: "Encontrar min/max",
          complexity: "O(log n) promedio",
          notes: "Ir siempre a la izquierda/derecha",
        },
        {
          operation: "PreOrder/InOrder/PostOrder",
          complexity: "O(n)",
          notes: "Visitar cada nodo una vez",
        },
        {
          operation: "LevelOrder (BFS)",
          complexity: "O(n)",
          notes: "Visitar cada nodo usando cola",
        },
      ];

    case TreeKind.AVL:
      return [
        {
          operation: "Insertar",
          complexity: "O(log n)",
          notes: "✅ Balanceo automático después de insertar",
        },
        {
          operation: "Buscar",
          complexity: "O(log n)",
          notes: "✅ Altura siempre balanceada",
        },
        {
          operation: "Eliminar",
          complexity: "O(log n)",
          notes: "✅ Rebalanceo después de eliminar",
        },
        {
          operation: "Rotación Simple",
          complexity: "O(1)",
          notes: "rotateLeft / rotateRight",
        },
        {
          operation: "Rotación Doble",
          complexity: "O(1)",
          notes: "Dos rotaciones simples",
        },
        {
          operation: "Calcular altura",
          complexity: "O(1)",
          notes: "Se almacena en cada nodo",
        },
        {
          operation: "Calcular balance",
          complexity: "O(1)",
          notes: "height(left) - height(right)",
        },
        {
          operation: "PreOrder/InOrder/PostOrder",
          complexity: "O(n)",
          notes: "Visitar cada nodo una vez",
        },
      ];

    case TreeKind.Complete:
      return [
        {
          operation: "Insertar",
          complexity: "O(log n)",
          notes: "Se llena nivel por nivel, izquierda a derecha",
        },
        {
          operation: "Buscar",
          complexity: "O(n)",
          notes: "⚠️ No tiene propiedad de ordenamiento",
        },
        {
          operation: "Eliminar",
          complexity: "O(n)",
          notes: "Buscar + mantener completitud",
        },
        {
          operation: "Acceder padre",
          complexity: "O(1)",
          notes: "En array: parent = (i-1)/2",
        },
        {
          operation: "Acceder hijos",
          complexity: "O(1)",
          notes: "En array: left = 2i+1, right = 2i+2",
        },
        {
          operation: "LevelOrder (BFS)",
          complexity: "O(n)",
          notes: "En array, es recorrido secuencial",
        },
        {
          operation: "Altura del árbol",
          complexity: "O(1)",
          notes: "floor(log₂(n))",
        },
      ];

    default:
      return [];
  }
}

function getEducationalNote(kind: TreeKind): string | null {
  switch (kind) {
    case TreeKind.BST:
      return "El BST mantiene la propiedad: todos los valores a la izquierda son menores, todos a la derecha son mayores. Esto permite búsquedas eficientes O(log n) en promedio, pero puede degradarse a O(n) si las inserciones están ordenadas (árbol desbalanceado).";
    
    case TreeKind.AVL:
      return "⭐ El AVL garantiza que la diferencia de alturas entre subárboles izquierdo y derecho nunca sea mayor a 1. Esto asegura O(log n) SIEMPRE para insertar, buscar y eliminar, a costa de realizar rotaciones durante las modificaciones. Es ideal cuando las búsquedas son más frecuentes que las inserciones.";
    
    case TreeKind.Complete:
      return "Un árbol completo se llena nivel por nivel, de izquierda a derecha. Se puede representar eficientemente en un array sin usar punteros. Es la base de los heaps binarios usados en colas de prioridad y heapsort.";
    
    default:
      return null;
  }
}
