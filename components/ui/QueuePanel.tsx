"use client";
import React, { useState } from "react";
import { QueueKind } from "lib/queueModel";
import { useQueue } from "lib/useQueue";
import { QueueVisual } from "components/ui/QueueVisual";
import { QueueVisualAnimated } from "components/ui/QueueVisualAnimated";
import { CircularQueueVisual } from "./CircularQueueVisual";
import { PriorityQueueVisual } from "./PriorityQueueVisual";
import { ComplexityPanel } from "./ComplexityPanel";
import { QueueComplexityPanel } from "./QueueComplexityPanel";
import { Button } from "./button";
import { Play, Eye } from "lucide-react";
// en components/ui/QueuePanel.tsx (desde components/ui -> ../../lib/queueIterator)
import { QueueIterator } from "lib/queueIterator";

interface Props {
  initialKind?: QueueKind;
  initialCapacity?: number;
}

export const QueuePanel: React.FC<Props> = ({
  initialKind = QueueKind.SimpleShift,
  initialCapacity = 8,
}) => {
  const [kind, setKind] = useState<QueueKind>(initialKind);
  const [capacity, setCapacity] = useState(initialCapacity);
  const [inputValue, setInputValue] = useState("");
  const [priority, setPriority] = useState<number | undefined>();
  const [showAnimated, setShowAnimated] = useState(false);

  const q = useQueue<string>({
    kind,
    capacity,
    priorityModeIsMin: true,
  });

  // iterator controller local (se crea a partir de q.rawImpl)
  const [iterator, setIterator] = useState<QueueIterator<string> | null>(null);
  // índice a resaltar en la visual (corresponde al índice en el orden lógico)
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);

  const handleEnqueue = () => {
    if (!inputValue.trim()) return;
    q.enqueue(
      inputValue.trim(),
      kind === QueueKind.Priority ? priority : undefined
    );
    setInputValue("");
    setPriority(undefined);

    // si hay un iterador activo, actualizamos snapshot reiniciando (decisión didáctica)
    if (iterator) {
      const it = new QueueIterator(q.rawImpl as any);
      setIterator(it);
      setHighlightIndex(it.isBefore() ? null : it.index);
    }
  };

  const handleDequeue = () => {
    q.dequeue();
    if (iterator) {
      const it = new QueueIterator(q.rawImpl as any);
      setIterator(it);
      setHighlightIndex(it.isBefore() ? null : it.index);
    }
  };

  const handleChangeKind = (newKind: QueueKind) => {
    setKind(newKind);
    q.recreate(newKind, capacity);
    // invalidamos iterador
    setIterator(null);
    setHighlightIndex(null);
  };

  const handleChangeCapacity = (delta: number) => {
    const newCap = Math.max(1, capacity + delta);
    setCapacity(newCap);
    q.recreate(kind, newCap);
    setIterator(null);
    setHighlightIndex(null);
  };

  // helper: clona el iterator para forzar re-render manteniendo su estado
  const cloneIterator = (src: QueueIterator<string>) => {
    const t = new QueueIterator(q.rawImpl as any);
    t.items = [...src.items];
    t.index = src.index;
    return t;
  };

  // --- Controles del iterador ---
  // dentro de components/ui/QueuePanel.tsx
const startIterator = () => {
  console.log("startIterator invoked, q.rawImpl:", q.rawImpl);
  try {
    const it = new QueueIterator(q.rawImpl as any);
    console.log("QueueIterator created, items:", it.items);
    setIterator(it);
    setHighlightIndex(null);
  } catch (err) {
    console.error("Error creando QueueIterator:", err);
  }
};  

  const iterNext = () => {
    if (!iterator) return;
    iterator.next();
    // clonamos para forzar re-render con el nuevo estado
    setIterator(cloneIterator(iterator));
    setHighlightIndex(iterator.index >= 0 ? iterator.index : null);
  };

  const iterPrev = () => {
    if (!iterator) return;
    iterator.prev();
    setIterator(cloneIterator(iterator));
    setHighlightIndex(iterator.index >= 0 ? iterator.index : null);
  };

  const iterReset = () => {
    if (!iterator) return;
    iterator.reset();
    setIterator(cloneIterator(iterator));
    setHighlightIndex(null);
  };
  // END iter controls

  return (
    <div className="flex flex-col gap-6">
      {/* Panel de Complejidad */}
      <QueueComplexityPanel kind={kind} />
      
      <div className="flex flex-col lg:flex-row gap-6">
      {/* Panel izquierdo */}
      <div className="w-full lg:w-80 p-4 border rounded-lg bg-white shadow-sm space-y-5">
        <h2 className="text-xl font-semibold">Cola ({kind})</h2>

        {/* Tipo de cola */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleChangeKind(QueueKind.SimpleShift)}
            className={`px-3 py-1 rounded border text-xs ${kind === QueueKind.SimpleShift ? "bg-green-600 text-white" : "bg-gray-50"}`}
          >
            Simple Shift
          </button>
          <button
            onClick={() => handleChangeKind(QueueKind.SimpleIndex)}
            className={`px-3 py-1 rounded border text-xs ${kind === QueueKind.SimpleIndex ? "bg-green-600 text-white" : "bg-gray-50"}`}
          >
            Simple Índices
          </button>
          <button
            onClick={() => handleChangeKind(QueueKind.Circular)}
            className={`px-3 py-1 rounded border text-xs ${kind === QueueKind.Circular ? "bg-green-600 text-white" : "bg-gray-50"}`}
          >
            Circular
          </button>
          <button
            onClick={() => handleChangeKind(QueueKind.Priority)}
            className={`px-3 py-1 rounded border text-xs ${kind === QueueKind.Priority ? "bg-green-600 text-white" : "bg-gray-50"}`}
          >
            Prioridad
          </button>
        </div>

        {/* Inputs */}
        <div className="space-y-2">
          <label className="text-xs font-medium">Valor a encolar</label>
          <input
            className="w-full border rounded px-2 py-1 text-sm"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Dato..."
          />
          {kind === QueueKind.Priority && (
            <input
              type="number"
              className="w-full border rounded px-2 py-1 text-sm"
              value={priority ?? ""}
              onChange={(e) => setPriority(e.target.value ? Number(e.target.value) : undefined)}
              placeholder="Prioridad (menor = mayor prioridad)"
            />
          )}
          <div className="flex gap-2">
            <button onClick={handleEnqueue} className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded px-3 py-1 text-sm">Enqueue</button>
            <button onClick={handleDequeue} className="flex-1 border rounded px-3 py-1 text-sm">Dequeue</button>
          </div>

          {/* Controles del iterador */}
          <div className="mt-3 space-y-2">
            <h4 className="text-sm font-medium">Iterador (didáctico)</h4>
            <div className="flex gap-2">
              <button onClick={startIterator} className="px-2 py-1 border rounded text-sm">Iniciar</button>
              <button onClick={iterPrev} className="px-2 py-1 border rounded text-sm">Prev</button>
              <button onClick={iterNext} className="px-2 py-1 border rounded text-sm">Next</button>
              <button onClick={iterReset} className="px-2 py-1 border rounded text-sm">Reset</button>
            </div>
            <div className="text-xs text-gray-600">
              {iterator ? (
                <>
                  índice: {iterator.index >= 0 ? iterator.index : "(antes)"} —{" "}
                  valor: {iterator.current() ? `${iterator.current()!.value}` : "(ninguno)"}
                </>
              ) : (
                <span>Iterador no iniciado</span>
              )}
            </div>
            <div className="text-[10px] text-gray-500">
              Usa Next/Prev para recorrer la snapshot de la cola. Al iniciar el iterador se crea una foto fija de los elementos (no se actualiza automáticamente al encolar/desencolar: pulsa Iniciar de nuevo para sincronizar).
            </div>
          </div>
        </div>

        {/* Capacidad, historial, complejidad */}
        <div className="space-y-1">
          <p className="text-xs">
            Capacidad: {q.capacity} | Usados: {q.size} / {q.capacity} ({Math.round((q.size / q.capacity) * 100)}%)
          </p>
          <div className="w-full h-2 bg-gray-200 rounded overflow-hidden">
            <div className="h-full bg-green-500 transition-all" style={{ width: `${(q.size / q.capacity) * 100}%` }} />
          </div>
        </div>

        <ComplexityPanel kind={kind} isMin={q.isMin} />
      </div>

      {/* Visualización */}
      <div className="flex-1 p-4 border rounded-lg bg-white shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Representación</h2>
          {/* Toggle for animated view (only for SimpleShift and SimpleIndex) */}
          {(kind === QueueKind.SimpleShift || kind === QueueKind.SimpleIndex) && (
            <div className="flex gap-2">
              <Button
                variant={!showAnimated ? "default" : "outline"}
                size="sm"
                onClick={() => setShowAnimated(false)}
                className={!showAnimated ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                <Eye className="h-4 w-4 mr-1" />
                Normal
              </Button>
              <Button
                variant={showAnimated ? "default" : "outline"}
                size="sm"
                onClick={() => setShowAnimated(true)}
                className={showAnimated ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                <Play className="h-4 w-4 mr-1" />
                Animada
              </Button>
            </div>
          )}
        </div>

        {kind === QueueKind.Priority ? (
          <PriorityQueueVisual queue={q.rawImpl as any} swapEvents={q.swapEvents} />
        ) : kind === QueueKind.Circular ? (
          <CircularQueueVisual queue={q.rawImpl as any} />
        ) : showAnimated ? (
          <QueueVisualAnimated items={Array.from(q.rawImpl as any)} kind={kind} />
        ) : (
          <QueueVisual rawImpl={q.rawImpl as any} kind={kind} highlightIndex={highlightIndex} />
        )}

        <p className="mt-4 text-[11px] text-gray-500">
          Interactúa con Enqueue / Dequeue{showAnimated ? ' y observa las animaciones paso a paso' : ' y usa el Iterador para recorrer la snapshot paso a paso'}.
        </p>
      </div>
      </div>
    </div>
  );
};