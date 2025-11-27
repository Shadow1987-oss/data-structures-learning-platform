"use client";
import React, { useEffect, useState } from "react";
import { PriorityQueue } from "lib/queueModel";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  queue: PriorityQueue<string>;
  swapEvents: { from: number; to: number; after: any[] }[];
}

export const PriorityQueueVisual: React.FC<Props> = ({ queue, swapEvents }) => {
  const heap = queue.getHeapArray();
  const [highlightIndices, setHighlightIndices] = useState<number[]>([]);

  useEffect(() => {
    if (swapEvents.length > 0) {
      const last = swapEvents[swapEvents.length - 1];
      setHighlightIndices([last.from, last.to]);
      const t = setTimeout(() => setHighlightIndices([]), 700);
      return () => clearTimeout(t);
    }
  }, [swapEvents]);

  // Agrupar por niveles
  const levels: { nodes: { idx: number; value: string; priority?: number }[] }[] =
    [];
  let idx = 0;
  let level = 0;
  while (idx < heap.length) {
    const count = Math.pow(2, level);
    const slice = heap.slice(idx, idx + count).map((h, local) => ({
      idx: idx + local,
      value: h.value.toString(),
      priority: h.priority,
    }));
    levels.push({ nodes: slice });
    idx += count;
    level++;
  }

  const ordered = queue.toArray();

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold mb-1">
          Vista heap (modo {queue.isMin() ? "Min" : "Max"})
        </h3>
        <div className="space-y-4">
          {levels.map((lvl, i) => (
            <div key={i} className="flex justify-center gap-4">
              {lvl.nodes.map((n) => {
                const hl = highlightIndices.includes(n.idx);
                return (
                  <motion.div
                    key={n.idx}
                    layout
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: hl ? 1.15 : 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className={`min-w-[60px] px-2 py-2 rounded border text-center text-xs shadow-sm ${
                      hl ? "bg-yellow-200" : "bg-green-50"
                    }`}
                  >
                    <div className="font-medium">{n.value}</div>
                    <div className="text-[10px] text-gray-600">
                      p={n.priority}
                    </div>
                    {i === 0 && (
                      <div className="text-[10px] text-blue-600 font-semibold">
                        root
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          ))}
          {heap.length === 0 && (
            <div className="text-gray-400 text-sm italic">Vacía</div>
          )}
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-1">Orden lógico de salida</h3>
        <div className="flex gap-2 flex-wrap border rounded p-2">
          <AnimatePresence>
            {ordered.map((n, i) => (
              <motion.div
                key={n.value + "-" + n.priority}
                layout
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                className="px-2 py-1 bg-purple-50 border rounded text-xs flex flex-col items-center"
              >
                <span>{n.value}</span>
                <span className="text-[10px]">p={n.priority}</span>
                {i === 0 && (
                  <span className="text-[10px] text-blue-600 font-semibold">
                    front
                  </span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          {ordered.length === 0 && (
            <div className="text-gray-400 text-sm italic">Vacía</div>
          )}
        </div>
        <p className="mt-2 text-[10px] text-gray-500">
          En modo Min el front es la menor prioridad numérica. En modo Max es la
          mayor. Swaps resaltados arriba.
        </p>
      </div>
    </div>
  );
};