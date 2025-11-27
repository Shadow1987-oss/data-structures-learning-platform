"use client";
import React from "react";
import { QueueItem, QueueKind, IQueue } from "lib/queueModel";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  rawImpl?: IQueue<string>;
  items?: QueueItem<string>[];
  kind?: QueueKind;
  // índice resaltado en el orden lógico (front->rear). null = nada resaltado
  highlightIndex?: number | null;
}

export const QueueVisual: React.FC<Props> = ({ rawImpl, items = [], kind = QueueKind.SimpleShift, highlightIndex = null }) => {
  const renderItems: QueueItem<string>[] = [];

  if (rawImpl && typeof rawImpl[Symbol.iterator] === "function") {
    for (const it of rawImpl as any) {
      renderItems.push(it);
    }
  } else {
    renderItems.push(...items);
  }

  return (
    <div className="relative">
      <div className="flex items-start gap-3">
        <div className="flex flex-col items-center text-[10px] text-gray-600 mt-8">
          <span className="font-semibold">Front</span>
          <span>↓</span>
        </div>
        <div className="flex gap-3 px-3 py-4 rounded border-dashed border flex-wrap min-h-[70px]">
          <AnimatePresence initial={false}>
            {renderItems.map((it, idx) => {
              const isHighlighted = highlightIndex !== null && idx === highlightIndex;
              return (
                <motion.div
                  key={`${it.value}-${idx}`}
                  layout
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className={`min-w-[50px] px-2 py-2 rounded border bg-green-50 text-center relative text-xs shadow-sm ${isHighlighted ? "ring-4 ring-yellow-300" : ""}`}
                >
                  <span className="font-medium">{it.value}</span>
                  {idx === renderItems.length - 1 && (
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[10px] text-gray-600">
                      Rear
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
          {renderItems.length === 0 && (
            <div className="text-gray-400 text-sm italic">Vacía</div>
          )}
        </div>
      </div>
      <p className="mt-2 text-[10px] text-gray-500">
        {kind === QueueKind.SimpleShift &&
          "Esta variante usa shift() ⇒ dequeue O(n). Sirve para mostrar el costo de mover elementos."}
        {kind === QueueKind.SimpleIndex &&
          "Índices front/rear ⇒ todas las operaciones O(1). Compactación ocasional si front avanza mucho."}
      </p>
    </div>
  );
};