'use client';
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Stack from '../../lib/stackModel';

type Props = {
  stack: Stack<string>;
  width?: number | string;
  height?: number;
  maxVisible?: number;
};

export default function StackVisual({ stack, width = '100%', height = 420, maxVisible = 12 }: Props) {
  const [data, setData] = useState<string[]>(stack.getData());
  const [capacity, setCapacity] = useState<number>(stack.getCapacity());
  const [pulseOverflow, setPulseOverflow] = useState(false);

  useEffect(() => {
    const u1 = stack.on('pushed', () => {
      setData(stack.getData());
    });
    const u2 = stack.on('popped', () => {
      setData(stack.getData());
    });
    const u3 = stack.on('capacityChanged', (p: any) => {
      setCapacity(p.capacity ?? stack.getCapacity());
      setData(stack.getData());
    });
    const u4 = stack.on('capacityExceeded', () => {
      setPulseOverflow(true);
      setTimeout(() => setPulseOverflow(false), 900);
      setData(stack.getData());
    });
    const u5 = stack.on('overflow', () => {
      // small pulse too
      setPulseOverflow(true);
      setTimeout(() => setPulseOverflow(false), 900);
    });
    return () => { u1(); u2(); u3(); u4(); u5(); };
  }, [stack]);

  const cap = Math.max(capacity, 1);
  const slotH = Math.max(28, Math.floor((height - 24) / cap));
  const containerH = slotH * cap + 24;
  const baseY = 12;

  // Render from bottom (data[0] bottom) to top (last)
  // For visual stacking we reverse when rendering to ensure z-order top above
  const items = [...data]; // assume push adds to end

  return (
    <div style={{ width, maxWidth: '100%' }}>
      <div
        className={`rounded-2xl p-4 border shadow-md`}
        style={{
          height: containerH,
          background: pulseOverflow ? 'linear-gradient(90deg, rgba(255,240,240,0.9), rgba(255,250,250,0.9))' : undefined,
          borderColor: pulseOverflow ? 'rgba(239,68,68,0.15)' : undefined,
          transition: 'border-color 200ms, background 200ms'
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm text-slate-500">Representación</div>
            <div className="text-base font-medium">Vista de la pila</div>
          </div>
          <div className="text-sm text-slate-500">Cap: {capacity}</div>
        </div>

        <div style={{ position: 'relative', height: slotH * cap, width: '100%' }}>
          {/* container frame */}
          <div style={{
            position: 'absolute', left: '8%', width: '84%', top: 0, height: slotH * cap,
            borderRadius: 12, border: '2px dashed rgba(15,23,42,0.06)', background: 'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(250,250,255,0.9))'
          }} />

          <AnimatePresence>
            {items.map((val, i) => {
              const slotIndex = i; // 0..n-1 bottom->top
              const y = slotH * (cap - 1 - slotIndex) + baseY;
              const isTop = i === items.length - 1;
              const key = `${val}::${i}`;

              return (
                <motion.div
                  layout
                  key={key}
                  initial={{ y: -60, opacity: 0, scale: 0.96 }}
                  animate={{ y, opacity: 1, scale: 1 }}
                  exit={{ y: -60, opacity: 0, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 34 }}
                  style={{
                    position: 'absolute',
                    left: '12%',
                    width: '76%',
                    height: slotH - 6,
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 12px',
                    boxSizing: 'border-box',
                    pointerEvents: 'none',
                    transformOrigin: 'center top',
                    zIndex: 100 + i,
                    background: isTop ? 'linear-gradient(90deg,#06b6d4,#10b981)' : 'linear-gradient(90deg,#eef2ff,#f8fafc)',
                    color: isTop ? 'white' : '#0f172a',
                    boxShadow: isTop ? '0 10px 30px rgba(16,185,129,0.12)' : '0 6px 18px rgba(2,6,23,0.04)',
                    border: isTop ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(15,23,42,0.04)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 8, display: 'flex', alignItems: 'center',
                      justifyContent: 'center', background: isTop ? 'rgba(255,255,255,0.14)' : 'rgba(96,165,250,0.08)',
                      color: isTop ? 'white' : '#0f172a', fontWeight: 700
                    }}>{i}</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{String(val)}</div>
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.9 }}>{isTop ? 'tope' : ''}</div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="mt-3 text-sm text-slate-500">
          Pulsa Push / Pop para ver la animación. El elemento superior se resalta.
        </div>
      </div>
    </div>
  );
}