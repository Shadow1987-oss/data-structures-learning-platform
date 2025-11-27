import React from "react";
import { QueueKind } from "lib/queueModel";

interface Props {
  kind: QueueKind;
  isMin: boolean;
}

export const ComplexityPanel: React.FC<Props> = ({ kind, isMin }) => {
  const rows = getRows(kind, isMin);
  return (
    <div className="border rounded p-2 bg-gray-50">
      <h4 className="text-xs font-semibold mb-2">Complejidad (aprox.)</h4>
      <table className="w-full text-[10px]">
        <thead>
          <tr className="text-left">
            <th className="font-medium">Operación</th>
            <th className="font-medium">Costo</th>
            <th className="font-medium">Notas</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.op}>
              <td>{r.op}</td>
              <td>{r.costo}</td>
              <td>{r.notas}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

function getRows(kind: QueueKind, isMin: boolean) {
  switch (kind) {
    case QueueKind.SimpleShift:
      return [
        { op: "enqueue", costo: "O(1)", notas: "push final" },
        {
          op: "dequeue",
          costo: "O(n)",
          notas: "shift desplaza elementos",
        },
        { op: "peek", costo: "O(1)", notas: "acceso índice 0" },
      ];
    case QueueKind.SimpleIndex:
      return [
        { op: "enqueue", costo: "O(1)", notas: "rear++" },
        { op: "dequeue", costo: "O(1)", notas: "front++" },
        {
          op: "compactación",
          costo: "O(n) ocasional",
          notas: "reorganiza para liberar espacio",
        },
        { op: "peek", costo: "O(1)", notas: "buffer[front]" },
      ];
    case QueueKind.Circular:
      return [
        { op: "enqueue", costo: "O(1)", notas: "tail = (tail+1)%cap" },
        { op: "dequeue", costo: "O(1)", notas: "head = (head+1)%cap" },
        { op: "peek", costo: "O(1)", notas: "head / tail-1" },
      ];
    case QueueKind.Priority:
      return [
        {
          op: "enqueue",
          costo: "O(log n)",
          notas: "bubbleUp en heap " + (isMin ? "min" : "max"),
        },
        {
          op: "dequeue",
          costo: "O(log n)",
          notas: "bubbleDown tras extraer raíz",
        },
        { op: "peek", costo: "O(1)", notas: "raíz del heap" },
        { op: "peekRear", costo: "O(n)", notas: "extremo opuesto (no índice directo)" },
      ];
    default:
      return [];
  }
}