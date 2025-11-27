// components/ui/QueueComplexityPanel.tsx
import React from "react";
import { QueueKind } from "../../lib/queueModel";
import { Card } from "./card";

interface Props {
  kind: QueueKind;
}

export const QueueComplexityPanel: React.FC<Props> = ({ kind }) => {
  const operations = getComplexityData(kind);
  const queueName = getQueueName(kind);
  const educationalNote = getEducationalNote(kind);

  return (
    <Card className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50">
      <h4 className="text-sm font-semibold mb-3">
        Complejidad Temporal - {queueName}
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
            {operations.map((op) => (
              <tr key={op.operation} className="hover:bg-white/50">
                <td className="p-2 font-medium">{op.operation}</td>
                <td className={`p-2 font-mono ${getComplexityColor(op.complexity)}`}>
                  {op.complexity}
                </td>
                <td className="p-2 text-gray-600">{op.notes}</td>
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
        <p className="text-xs text-gray-700">
          <span className="font-semibold text-purple-700">✨ Principio FIFO:</span> First In, First Out 
          {kind === QueueKind.Priority && " (excepto Priority Queue que ordena por prioridad)"}
        </p>
      </div>
    </Card>
  );
};

function getQueueName(kind: QueueKind): string {
  switch (kind) {
    case QueueKind.SimpleShift:
      return "Cola Simple (Shift)";
    case QueueKind.SimpleIndex:
      return "Cola con Índices";
    case QueueKind.Circular:
      return "Cola Circular";
    case QueueKind.Priority:
      return "Cola de Prioridad";
    default:
      return "Cola";
  }
}

function getComplexityColor(complexity: string): string {
  if (complexity === "O(1)") return "text-green-600 font-bold";
  if (complexity.includes("amortizado")) return "text-blue-600 font-bold";
  if (complexity === "O(log n)") return "text-cyan-600 font-bold";
  if (complexity === "O(n)") return "text-orange-600 font-bold";
  return "text-gray-700";
}

interface Operation {
  operation: string;
  complexity: string;
  notes: string;
}

function getComplexityData(kind: QueueKind): Operation[] {
  switch (kind) {
    case QueueKind.SimpleShift:
      return [
        {
          operation: "enqueue()",
          complexity: "O(1)",
          notes: "Push al final del array",
        },
        {
          operation: "dequeue()",
          complexity: "O(n)",
          notes: "⚠️ shift() mueve todos los elementos",
        },
        {
          operation: "peekFront()",
          complexity: "O(1)",
          notes: "Acceso al primer elemento",
        },
        {
          operation: "peekRear()",
          complexity: "O(1)",
          notes: "Acceso al último elemento",
        },
        {
          operation: "isEmpty()",
          complexity: "O(1)",
          notes: "Verificar longitud",
        },
        {
          operation: "isFull()",
          complexity: "O(1)",
          notes: "Comparar con capacidad",
        },
      ];

    case QueueKind.SimpleIndex:
      return [
        {
          operation: "enqueue()",
          complexity: "O(1)",
          notes: "Incrementar rear",
        },
        {
          operation: "dequeue()",
          complexity: "O(1) amortizado",
          notes: "Incrementar front, compactar ocasionalmente",
        },
        {
          operation: "peekFront()",
          complexity: "O(1)",
          notes: "Acceso por índice front",
        },
        {
          operation: "peekRear()",
          complexity: "O(1)",
          notes: "Acceso por índice rear",
        },
        {
          operation: "compactación",
          complexity: "O(n)",
          notes: "Solo cuando front > capacity/2",
        },
      ];

    case QueueKind.Circular:
      return [
        {
          operation: "enqueue()",
          complexity: "O(1)",
          notes: "✅ Aritmética modular (rear + 1) % cap",
        },
        {
          operation: "dequeue()",
          complexity: "O(1)",
          notes: "✅ Aritmética modular (front + 1) % cap",
        },
        {
          operation: "peekFront()",
          complexity: "O(1)",
          notes: "Acceso directo por índice",
        },
        {
          operation: "peekRear()",
          complexity: "O(1)",
          notes: "Acceso directo por índice",
        },
        {
          operation: "isEmpty()",
          complexity: "O(1)",
          notes: "Comparar count === 0",
        },
        {
          operation: "isFull()",
          complexity: "O(1)",
          notes: "Comparar count === capacity",
        },
      ];

    case QueueKind.Priority:
      return [
        {
          operation: "enqueue()",
          complexity: "O(log n)",
          notes: "bubbleUp en binary heap",
        },
        {
          operation: "dequeue()",
          complexity: "O(log n)",
          notes: "bubbleDown en binary heap",
        },
        {
          operation: "peekFront()",
          complexity: "O(1)",
          notes: "Raíz del heap (índice 0)",
        },
        {
          operation: "peekRear()",
          complexity: "O(1)",
          notes: "Último elemento insertado",
        },
        {
          operation: "bubbleUp",
          complexity: "O(log n)",
          notes: "Altura del árbol binario",
        },
        {
          operation: "bubbleDown",
          complexity: "O(log n)",
          notes: "Altura del árbol binario",
        },
      ];

    default:
      return [];
  }
}

function getEducationalNote(kind: QueueKind): string | null {
  switch (kind) {
    case QueueKind.SimpleShift:
      return "Esta implementación es INTENCIONALMENTE ineficiente. El método shift() tiene complejidad O(n) porque mueve todos los elementos. Se mantiene con propósitos educativos para demostrar la diferencia entre corrección funcional y eficiencia algorítmica.";
    
    case QueueKind.SimpleIndex:
      return "Usa índices front/rear para evitar shift(). La compactación ocasional mantiene el array pequeño. Complejidad O(1) amortizado significa que la mayoría de operaciones son O(1), pero ocasionalmente hay una operación O(n).";
    
    case QueueKind.Circular:
      return "⭐ IMPLEMENTACIÓN ÓPTIMA: Usa aritmética modular (%) para 'envolver' los índices cuando llegan al final del array. No necesita compactación ni movimientos de elementos. Esta es la implementación clásica que se enseña en cursos de estructuras de datos.";
    
    case QueueKind.Priority:
      return "No sigue FIFO estrictamente. Usa un binary min-heap para mantener los elementos ordenados por prioridad. El elemento con menor valor de prioridad siempre está en la raíz (índice 0), garantizando O(log n) para inserciones y eliminaciones.";
    
    default:
      return null;
  }
}
