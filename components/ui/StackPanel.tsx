'use client';
import React, { useEffect, useState } from 'react';
import Stack from '../../lib/stackModel';
import { StackIterator } from '../../lib/stackIterator';
import OverflowModal from './OverflowModal';
import { Button } from './button';
import { Layers, Plus, Minus, Eye, Inbox } from 'lucide-react';
import { StackComplexityPanel } from './StackComplexityPanel';

type Props = {
  stack?: Stack<string>;
  className?: string;
};

export default function StackPanel({ stack: externalStack, className }: Props) {
  const [stack] = useState<Stack<string>>(() => externalStack ?? new Stack<string>(8));
  const [input, setInput] = useState('');
  const [log, setLog] = useState<string[]>([]);
  const [top, setTop] = useState<{ index: number; value: string } | null>(null);
  const [data, setData] = useState<string[]>([]);
  const [overflowOpen, setOverflowOpen] = useState(false);
  const [overflowPayload, setOverflowPayload] = useState<any>(null);
  const [flash, setFlash] = useState<'push' | 'pop' | null>(null);
  const [announcer, setAnnouncer] = useState<string>('');
  
  // Iterator controller local (se crea a partir del stack)
  const [iterator, setIterator] = useState<StackIterator<string> | null>(null);
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);

  useEffect(() => {
    const unsubPushed = stack.on('pushed', (p: any) => {
      const msg = `Inserted ${String(p.value)}. Tope ${String(p.value)}.`;
      setLog(l => [msg, ...l]);
      setData(p.data || []);
      setFlash('push');
      setAnnouncer(msg);
      setTimeout(() => { setFlash(null); setAnnouncer(''); }, 600);
    });
    const unsubPopped = stack.on('popped', (p: any) => {
      const msg = `Removed ${String(p.value)}.`;
      setLog(l => [msg, ...l]);
      setData(p.data || []);
      setFlash('pop');
      setAnnouncer(msg);
      setTimeout(() => { setFlash(null); setAnnouncer(''); }, 600);
    });
    const unsubTop = stack.on('topChanged', (p: any) => {
      setTop(p ?? null);
    });
    const unsubOverflow = stack.on('overflow', (p: any) => {
      const msg = `Overflow: tried to push ${String(p.value)}.`;
      setLog(l => [msg, ...l]);
      setOverflowPayload(p);
      setOverflowOpen(true);
      setAnnouncer(msg);
      setTimeout(() => setAnnouncer(''), 900);
    });
    const unsubUnderflow = stack.on('underflow', () => {
      const msg = 'Underflow: stack empty.';
      setLog(l => [msg, ...l]);
      setAnnouncer(msg);
      setTimeout(() => setAnnouncer(''), 900);
    });

    // inicial sync
    setData(stack.getData());
    setTop(stack.isEmpty() ? null : { index: stack.size() - 1, value: String(stack.peek()) });

    return () => {
      unsubPushed(); unsubPopped(); unsubTop(); unsubOverflow(); unsubUnderflow();
    };
  }, [stack]);

  function doPush() {
    if (input.trim() === '') return;
    const res = stack.push(input.trim());
    if (!res.ok && res.reason === 'overflow') {
      // handled by listener
    } else {
      setInput('');
    }
    // Reiniciar iterador al modificar la pila
    if (iterator) {
      const it = new StackIterator(stack);
      setIterator(it);
    }
  }

  function doPop() {
    const r = stack.pop();
    if (!r.ok && r.reason === 'underflow') {
      // handled by listener
    }
    // Reiniciar iterador al modificar la pila
    if (iterator) {
      const it = new StackIterator(stack);
      setIterator(it);
    }
  }

  function doPeek() {
    const p = stack.peek();
    setLog(l => [(p === null ? 'Peek: empty' : `Peek: "${String(p)}"`), ...l]);
  }

  function increaseCap(by = 1) {
    stack.setCapacity(stack.getCapacity() + by);
    setLog(l => [`Capacity -> ${stack.getCapacity()}`, ...l]);
    setOverflowOpen(false);
    setAnnouncer(`Capacity set to ${stack.getCapacity()}`);
    setTimeout(() => setAnnouncer(''), 900);
  }

  function decreaseCap(by = 1) {
    stack.setCapacity(Math.max(1, stack.getCapacity() - by));
    setLog(l => [`Capacity -> ${stack.getCapacity()}`, ...l]);
    setAnnouncer(`Capacity set to ${stack.getCapacity()}`);
    setTimeout(() => setAnnouncer(''), 900);
  }

  function discardOverflow() {
    setOverflowOpen(false);
    setOverflowPayload(null);
    setLog(l => ['Discarded attempted insert after overflow', ...l]);
    setAnnouncer('Attempt discarded');
    setTimeout(() => setAnnouncer(''), 900);
  }

  // --- Controles del iterador ---
  // Helper: clona el iterator para forzar re-render manteniendo su estado
  const cloneIterator = (src: StackIterator<string>) => {
    const t = new StackIterator(stack);
    t.items = src.items;
    t.index = src.index;
    return t;
  };

  const startIterator = () => {
    const it = new StackIterator(stack);
    setIterator(it);
    setHighlightIndex(null);
  };

  const iterNext = () => {
    if (!iterator) return;
    iterator.next();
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
    <div className={className} style={{ minWidth: 340 }}>
      {/* Panel de Complejidad */}
      <div className="mb-4">
        <StackComplexityPanel />
      </div>

      <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-md bg-gradient-to-br from-emerald-50 to-emerald-100">
            <Layers className="h-8 w-8 text-emerald-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold">Pila (Stack)</h3>
            <p className="text-sm text-muted-foreground">Interacción LIFO — push · pop · peek</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground">Capacidad</div>
            <div className="text-sm font-medium">{stack.getCapacity()}</div>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Valor para push"
            className="flex-1 rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
            onKeyDown={e => { if (e.key === 'Enter') doPush(); }}
            aria-label="Valor para push"
          />
          <Button size="lg" onClick={doPush} className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-md">
            Push
          </Button>
          <Button variant="outline" size="lg" onClick={doPop}>
            Pop
          </Button>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={doPeek} className="flex items-center gap-2">
            <Eye className="h-4 w-4" /> Peek
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => increaseCap(1)} className="flex items-center gap-2">
              <Plus className="h-4 w-4" /> +Cap
            </Button>
            <Button variant="ghost" size="sm" onClick={() => decreaseCap(1)} className="flex items-center gap-2">
              <Minus className="h-4 w-4" /> -Cap
            </Button>
          </div>

          <div className="ml-auto text-sm text-muted-foreground">
            Tope:
            <div className="mt-1 text-base font-medium">{top ? `${top.value} (idx ${top.index})` : 'vacío'}</div>
          </div>
        </div>

        {/* progress bar visual small */}
        <div className="mt-4">
          <div className="text-xs text-muted-foreground mb-2">Uso de capacidad</div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className="h-2 rounded-full bg-emerald-500 transition-all"
              style={{ width: `${Math.min(100, Math.round((data.length / stack.getCapacity()) * 100))}%` }}
              aria-hidden
            />
          </div>
          <div className="mt-1 text-xs text-muted-foreground">{data.length} de {stack.getCapacity()} usados</div>
        </div>

        {/* Elements list */}
        <div className="mt-4">
          <div className="text-sm text-muted-foreground mb-2">Elementos (tope arriba):</div>
          {data.length === 0 ? (
            <div className="flex items-center gap-3 rounded-lg border border-dashed border-slate-200 bg-white p-5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50">
                <Inbox className="h-5 w-5 text-emerald-600" />
              </div>
              <div className="text-sm text-slate-500">No hay elementos</div>
            </div>
          ) : (
            <ol className="space-y-3">
              {[...data].reverse().map((v, i) => {
                const idx = data.length - 1 - i;
                const isHighlighted = highlightIndex === idx;
                return (
                  <li
                    key={i}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 shadow-sm transition-all ${
                      isHighlighted ? 'bg-emerald-100 border-emerald-400 ring-2 ring-emerald-300' : 'bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-9 w-9 flex items-center justify-center rounded-md font-semibold ${
                        isHighlighted ? 'bg-emerald-200 text-emerald-700' : 'bg-emerald-50 text-emerald-600'
                      }`}>{idx}</div>
                      <div className={`text-sm font-medium ${
                        isHighlighted ? 'text-emerald-700' : ''
                      }`}>{v}</div>
                    </div>
                    <div className="text-xs text-slate-400">idx {idx}</div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        {/* Controles del iterador */}
        <div className="mt-4 space-y-2 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
          <h4 className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Iterador (didáctico)</h4>
          <div className="flex gap-2">
            <button onClick={startIterator} className="px-3 py-1.5 border border-emerald-300 dark:border-emerald-700 rounded text-sm bg-white dark:bg-gray-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition-colors">Iniciar</button>
            <button onClick={iterPrev} className="px-3 py-1.5 border border-emerald-300 dark:border-emerald-700 rounded text-sm bg-white dark:bg-gray-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition-colors">Prev</button>
            <button onClick={iterNext} className="px-3 py-1.5 border border-emerald-300 dark:border-emerald-700 rounded text-sm bg-white dark:bg-gray-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition-colors">Next</button>
            <button onClick={iterReset} className="px-3 py-1.5 border border-emerald-300 dark:border-emerald-700 rounded text-sm bg-white dark:bg-gray-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition-colors">Reset</button>
          </div>
          <div className="text-xs text-emerald-600 dark:text-emerald-400">
            {iterator ? (
              <>
                índice: {iterator.index >= 0 ? iterator.index : "(antes)"} —{" "}
                valor: {iterator.current() ? `"${iterator.current()}"` : "(ninguno)"}
                {iterator.isTop() && " [TOPE]"}
                {iterator.isBottom() && " [FONDO]"}
              </>
            ) : (
              <span>Iterador no iniciado</span>
            )}
          </div>
          <div className="text-[10px] text-emerald-600/80 dark:text-emerald-400/80">
            Usa Next/Prev para recorrer la snapshot de la pila (bottom→top). Al iniciar el iterador se crea una foto fija de los elementos (no se actualiza automáticamente: pulsa Iniciar de nuevo para sincronizar).
          </div>
        </div>

        {/* History */}
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Historial</div>
            <button
              className="text-xs text-muted-foreground hover:underline"
              onClick={() => setLog([])}
            >
              Limpiar
            </button>
          </div>

          <div className="mt-2 max-h-40 overflow-auto">
            <ul className="space-y-2 text-sm">
              {log.length === 0 ? (
                <li className="text-sm text-slate-500">No hay acciones aún</li>
              ) : (
                log.map((l, i) => <li key={i} className="text-slate-700">• {l}</li>)
              )}
            </ul>
          </div>
        </div>
      </div>

      <OverflowModal
        open={overflowOpen}
        message={overflowPayload ? `Intento añadir "${String(overflowPayload.value)}" pero la capacidad es ${overflowPayload.capacity}.` : undefined}
        onClose={() => setOverflowOpen(false)}
        onIncreaseCapacity={() => increaseCap(4)}
        onDiscard={discardOverflow}
      />

      {/* Screen reader announcer */}
      <div aria-live="polite" className="sr-only">{announcer}</div>
    </div>
  );
}