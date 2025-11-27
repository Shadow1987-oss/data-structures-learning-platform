"use client";
import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { CircularQueue } from "lib/queueModel";
import { motion } from "framer-motion";

interface Props {
  queue: CircularQueue<string>;
  cellSize?: number; // tamaño de cada celda en px
  padding?: number; // padding interior al borde del contenedor
  gap?: number; // espacio mínimo deseado entre celdas en px
}

export const CircularQueueVisual: React.FC<Props> = ({
  queue,
  cellSize = 64,
  padding = 20,
  gap = 12,
}) => {
  const buf = queue.getRawBuffer();
  const cap = buf.length;
  const head = queue.getHeadIndex();
  const tail = queue.getTailIndex();
  const full = queue.isFull();
  const empty = queue.isEmpty();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ w: 600, h: 320 });

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = () => {
      const rect = el.getBoundingClientRect();
      setSize({ w: rect.width || 600, h: Math.max(240, rect.height || 320) });
    };
    ro();
    window.addEventListener("resize", ro);
    return () => window.removeEventListener("resize", ro);
  }, []);

  const positions = useMemo(() => {
    const centerX = size.w / 2;
    const centerY = Math.max(cellSize + 30, size.h / 2);
    // radio máximo disponible por contenedor (dejando padding)
    const maxRadius = Math.min(centerX, centerY) - cellSize / 2 - padding;

    // radio mínimo necesario para que el arco por celda >= (cellSize + gap)
    // longitud de arco por celda ≈ (2πr) / cap  => r >= cap*(cellSize+gap) / (2π)
    const minRadiusByGap =
      cap > 1 ? (cap * (cellSize + gap)) / (2 * Math.PI) : cellSize / 2 + padding;

    // elegimos el radio final como el máximo entre minRadiusByGap y una fracción del maxRadius
    const radius = Math.max(Math.min(maxRadius, Math.max(minRadiusByGap, cellSize)), cellSize);

    const pos: { left: number; top: number }[] = [];
    for (let i = 0; i < cap; i++) {
      // empezamos en -90deg (arriba) para idx 0
      const angle = (i / cap) * Math.PI * 2 - Math.PI / 2;
      const x = centerX + radius * Math.cos(angle) - cellSize / 2;
      const y = centerY + radius * Math.sin(angle) - cellSize / 2;
      pos.push({ left: x, top: y });
    }
    return { pos, centerX, centerY, radius, maxRadius, minRadiusByGap };
  }, [cap, size.w, size.h, cellSize, padding, gap]);

  const logical = queue.toArray();

  return (
    <div className="w-full space-y-4">
      <div
        ref={containerRef}
        className="relative w-full bg-transparent"
        style={{ height: Math.max(240, size.h) }}
      >
        <div className="absolute inset-0">
          {/* guía circular */}
          <svg
            className="absolute inset-0 pointer-events-none"
            width={size.w}
            height={size.h}
          >
            <circle
              cx={positions.centerX}
              cy={positions.centerY}
              r={positions.radius}
              stroke="#e6e6e6"
              strokeWidth={1}
              fill="none"
            />
          </svg>

          {buf.map((slot, idx) => {
            const p = positions.pos[idx];
            const isHead = idx === head && !empty;
            const isTail = idx === tail;
            const sameCellFull = full && head === tail;
            const cellKey = `cell-${idx}`;
            return (
              <motion.div
                key={cellKey}
                layout
                animate={{ left: p.left, top: p.top }}
                transition={{ type: "spring", stiffness: 250, damping: 30 }}
                style={{
                  position: "absolute",
                  width: cellSize,
                  height: cellSize,
                }}
              >
                <div
                  className={`w-full h-full flex flex-col items-center justify-center rounded border text-sm shadow-sm ${
                    slot ? "bg-green-50" : "bg-gray-50"
                  }`}
                >
                  {slot ? (
                    <div className="font-medium">{slot.value}</div>
                  ) : (
                    <div className="text-gray-400">—</div>
                  )}
                </div>

                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: cellSize + 6,
                    width: cellSize,
                    textAlign: "center",
                    fontSize: 11,
                    color: "#6B7280",
                  }}
                >
                  idx: {idx}
                </div>

                {isHead && !sameCellFull && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: -18,
                      width: cellSize,
                      textAlign: "center",
                      fontSize: 11,
                      color: "#2563EB",
                      fontWeight: 600,
                    }}
                  >
                    head
                  </div>
                )}
                {isTail && !sameCellFull && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: -28,
                      width: cellSize,
                      textAlign: "center",
                      fontSize: 11,
                      color: "#7C3AED",
                      fontWeight: 600,
                    }}
                  >
                    tail
                  </div>
                )}
                {sameCellFull && idx === head && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: -26,
                      width: cellSize,
                      textAlign: "center",
                      fontSize: 11,
                      color: "#DC2626",
                      fontWeight: 700,
                    }}
                  >
                    head / tail
                    <div style={{ fontSize: 10, color: "#ef4444" }}>(next, full)</div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Orden lógico (front → rear)</h4>
        <div className="flex gap-2 flex-wrap">
          {logical.length === 0 && <div className="text-gray-400 italic">Vacía</div>}
          {logical.map((it, i) => (
            <div key={i} className="px-3 py-1 bg-purple-50 border rounded text-xs">
              <div className="font-medium">{it.value}</div>
              <div className="text-[10px] text-gray-600">salida #{i + 1}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};