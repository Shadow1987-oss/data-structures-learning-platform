// components/ui/ListComplexityPanel.tsx
import React from "react";
import { ListType } from "../../lib/linkedLists";
import { Card } from "./card";

interface Props {
  kind: ListType;
}

export const ListComplexityPanel: React.FC<Props> = ({ kind }) => {
  const operations = getComplexityData(kind);
  const kindName = getKindName(kind);

  return (
    <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50">
      <h4 className="text-sm font-semibold mb-3">
        Complejidad Temporal - {kindName}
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
    </Card>
  );
};

function getKindName(kind: ListType): string {
  switch (kind) {
    case ListType.Singly:
      return "Lista Simple";
    case ListType.Doubly:
      return "Lista Doblemente Enlazada";
    case ListType.Circular:
      return "Lista Circular";
    default:
      return "Lista";
  }
}

function getComplexityColor(complexity: string): string {
  if (complexity === "O(1)") return "text-green-600 font-bold";
  if (complexity === "O(n)") return "text-yellow-600 font-bold";
  return "text-gray-700";
}

interface Operation {
  operation: string;
  complexity: string;
  notes: string;
}

function getComplexityData(kind: ListType): Operation[] {
  const isDouble = kind === ListType.Doubly;

  return [
    {
      operation: "Insertar al inicio",
      complexity: "O(1)",
      notes: "Actualizar head/tail",
    },
    {
      operation: "Insertar al final",
      complexity: "O(1)",
      notes: "Con puntero tail",
    },
    {
      operation: "Insertar en posición",
      complexity: "O(n)",
      notes: "Recorrer hasta posición",
    },
    {
      operation: "Eliminar del inicio",
      complexity: "O(1)",
      notes: "Actualizar head",
    },
    {
      operation: "Eliminar del final",
      complexity: isDouble ? "O(1)" : "O(n)",
      notes: isDouble ? "Con prev pointer" : "Buscar penúltimo",
    },
    {
      operation: "Buscar por valor",
      complexity: "O(n)",
      notes: "Recorrido lineal",
    },
    {
      operation: "Acceso por índice",
      complexity: "O(n)",
      notes: "Sin acceso directo",
    },
    {
      operation: "Invertir lista",
      complexity: isDouble ? "O(1)" : "O(n)",
      notes: isDouble ? "Intercambiar ptrs" : "Recorrido completo",
    },
  ];
}
