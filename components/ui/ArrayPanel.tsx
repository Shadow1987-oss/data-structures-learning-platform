// components/ui/ArrayPanel.tsx
'use client';

import React, { useEffect, useState } from 'react';
import DynamicArray from '../../lib/arrayModel';
import { ArrayIterator } from '../../lib/arrayIterator';
import ArrayVisual from './ArrayVisual';
import { ArrayComplexityPanel } from './ArrayComplexityPanel';
import { Button } from './button';
import { Grid3x3, Plus, Trash2, Search, ArrowUpDown, RotateCw, Shuffle } from 'lucide-react';

type Props = {
  array?: DynamicArray<number>;
  className?: string;
};

export default function ArrayPanel({ array: externalArray, className }: Props) {
  const [array] = useState<DynamicArray<number>>(() => externalArray ?? new DynamicArray<number>(20));
  const [data, setData] = useState<number[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
  const [searchIndex, setSearchIndex] = useState<number | null>(null);
  
  // Iterator controller local
  const [iterator, setIterator] = useState<ArrayIterator<number> | null>(null);
  const [iteratorHighlight, setIteratorHighlight] = useState<number | null>(null);
  
  // Inputs
  const [valueInput, setValueInput] = useState('');
  const [indexInput, setIndexInput] = useState('');
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    // Suscripciones a eventos
    const unsubInserted = array.on('inserted', (p: any) => {
      const msg = p.operation === 'append' 
        ? `Agregado ${p.value} al final (índice ${p.index})`
        : p.operation === 'fillRandom'
        ? `Llenado con ${p.count} valores aleatorios`
        : `Insertado ${p.value} en índice ${p.index} (desplazó ${p.shifted} elementos)`;
      setLog(l => [msg, ...l]);
      setData(p.data);
      setHighlightIndex(p.index);
      setTimeout(() => setHighlightIndex(null), 800);
    });

    const unsubDeleted = array.on('deleted', (p: any) => {
      setLog(l => [`Eliminado ${p.value} de índice ${p.index} (desplazó ${p.shifted} elementos)`, ...l]);
      setData(p.data);
    });

    const unsubUpdated = array.on('updated', (p: any) => {
      setLog(l => [`Actualizado índice ${p.index}: ${p.oldValue} → ${p.value}`, ...l]);
      setData(p.data);
      setHighlightIndex(p.index);
      setTimeout(() => setHighlightIndex(null), 800);
    });

    const unsubSearched = array.on('searched', (p: any) => {
      const algo = p.algorithm === 'binary' ? 'Búsqueda Binaria' : 'Búsqueda Lineal';
      const msg = p.found 
        ? `${algo}: ${p.value} encontrado en índice ${p.index} (${p.comparisons} comparaciones)`
        : `${algo}: ${p.value} no encontrado (${p.comparisons} comparaciones)`;
      setLog(l => [msg, ...l]);
      setSearchIndex(p.found ? p.index : null);
      setTimeout(() => setSearchIndex(null), 2000);
    });

    const unsubSorted = array.on('sorted', (p: any) => {
      setLog(l => ['Arreglo ordenado ascendentemente', ...l]);
      setData(p.data);
    });

    const unsubReversed = array.on('reversed', (p: any) => {
      setLog(l => ['Arreglo invertido', ...l]);
      setData(p.data);
    });

    const unsubCleared = array.on('cleared', () => {
      setLog(l => ['Arreglo limpiado', ...l]);
      setData([]);
    });

    const unsubCapacity = array.on('capacityChanged', (p: any) => {
      setLog(l => [`Capacidad cambiada a ${p.capacity}`, ...l]);
      setData(p.data);
    });

    // Estado inicial
    setData(array.getData());

    return () => {
      unsubInserted();
      unsubDeleted();
      unsubUpdated();
      unsubSearched();
      unsubSorted();
      unsubReversed();
      unsubCleared();
      unsubCapacity();
    };
  }, [array]);

  function handleAppend() {
    const value = Number(valueInput);
    if (isNaN(value)) return;
    const success = array.append(value);
    if (success) {
      setValueInput('');
    } else {
      setLog(l => ['Error: Arreglo lleno', ...l]);
    }
  }

  function handleInsert() {
    const value = Number(valueInput);
    const index = Number(indexInput);
    if (isNaN(value) || isNaN(index)) return;
    const success = array.insert(index, value);
    if (success) {
      setValueInput('');
      setIndexInput('');
    } else {
      setLog(l => ['Error: Índice inválido o arreglo lleno', ...l]);
    }
  }

  function handleDelete() {
    const index = Number(indexInput);
    if (isNaN(index)) return;
    const deleted = array.delete(index);
    if (!deleted) {
      setLog(l => ['Error: Índice inválido', ...l]);
    } else {
      setIndexInput('');
    }
  }

  function handleSearch() {
    const value = Number(searchInput);
    if (isNaN(value)) return;
    array.search(value);
  }

  function handleBinarySearch() {
    const value = Number(searchInput);
    if (isNaN(value)) return;
    array.binarySearch(value);
  }

  function handleSort() {
    array.sort((a, b) => a - b);
  }

  function handleReverse() {
    array.reverse();
  }

  function handleFillRandom() {
    array.fillRandom(10, 1, 99);
  }

  function handleClear() {
    array.clear();
  }

  // --- Controles del iterador ---
  const cloneIterator = (src: ArrayIterator<number>) => {
    const t = new ArrayIterator(array);
    t.items = src.items;
    t.index = src.index;
    return t;
  };

  const startIterator = () => {
    const it = new ArrayIterator(array);
    setIterator(it);
    setIteratorHighlight(null);
  };

  const iterNext = () => {
    if (!iterator) return;
    iterator.next();
    setIterator(cloneIterator(iterator));
    setIteratorHighlight(iterator.index >= 0 ? iterator.index : null);
  };

  const iterPrev = () => {
    if (!iterator) return;
    iterator.prev();
    setIterator(cloneIterator(iterator));
    setIteratorHighlight(iterator.index >= 0 ? iterator.index : null);
  };

  const iterReset = () => {
    if (!iterator) return;
    iterator.reset();
    setIterator(cloneIterator(iterator));
    setIteratorHighlight(null);
  };
  // END iter controls

  return (
    <div className={className}>
      {/* Panel de Complejidad */}
      <div className="mb-4">
        <ArrayComplexityPanel />
      </div>

      <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-md bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/40 dark:to-pink-900/40">
            <Grid3x3 className="h-8 w-8 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Arreglo (Array)</h3>
            <p className="text-sm text-muted-foreground dark:text-gray-400">
              Memoria contigua — acceso O(1) por índice
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground dark:text-gray-400">Capacidad</div>
            <div className="text-sm font-medium text-gray-800 dark:text-gray-200">{array.getCapacity()}</div>
          </div>
        </div>

        {/* Controles principales */}
        <div className="space-y-3">
          {/* Agregar al final */}
          <div className="flex gap-2">
            <input
              type="number"
              value={valueInput}
              onChange={e => setValueInput(e.target.value)}
              placeholder="Valor"
              className="flex-1 rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              onKeyDown={e => { if (e.key === 'Enter') handleAppend(); }}
            />
            <Button onClick={handleAppend} className="bg-purple-600 hover:bg-purple-700 text-white">
              <Plus className="h-4 w-4 mr-1" /> Append
            </Button>
          </div>

          {/* Insertar en índice */}
          <div className="flex gap-2">
            <input
              type="number"
              value={indexInput}
              onChange={e => setIndexInput(e.target.value)}
              placeholder="Índice"
              className="w-24 rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <Button onClick={handleInsert} variant="outline" size="sm">
              Insert
            </Button>
            <Button onClick={handleDelete} variant="outline" size="sm">
              <Trash2 className="h-4 w-4 mr-1" /> Delete
            </Button>
          </div>

          {/* Búsqueda */}
          <div className="flex gap-2">
            <input
              type="number"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              placeholder="Buscar valor"
              className="flex-1 rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              onKeyDown={e => { if (e.key === 'Enter') handleSearch(); }}
            />
            <Button onClick={handleSearch} variant="outline" size="sm">
              <Search className="h-4 w-4 mr-1" /> Lineal
            </Button>
            <Button onClick={handleBinarySearch} variant="outline" size="sm">
              <Search className="h-4 w-4 mr-1" /> Binaria
            </Button>
          </div>

          {/* Operaciones masivas */}
          <div className="flex gap-2 flex-wrap">
            <Button onClick={handleSort} variant="secondary" size="sm">
              <ArrowUpDown className="h-4 w-4 mr-1" /> Sort
            </Button>
            <Button onClick={handleReverse} variant="secondary" size="sm">
              <RotateCw className="h-4 w-4 mr-1" /> Reverse
            </Button>
            <Button onClick={handleFillRandom} variant="secondary" size="sm">
              <Shuffle className="h-4 w-4 mr-1" /> Fill Random
            </Button>
            <Button onClick={handleClear} variant="ghost" size="sm">
              Clear
            </Button>
          </div>
        </div>

        {/* Barra de progreso */}
        <div className="mt-4">
          <div className="text-xs text-muted-foreground dark:text-gray-400 mb-2">Uso de capacidad</div>
          <div className="w-full bg-slate-100 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
            <div
              className="h-2 rounded-full bg-purple-500 dark:bg-purple-600 transition-all"
              style={{ width: `${Math.min(100, Math.round((data.length / array.getCapacity()) * 100))}%` }}
            />
          </div>
          <div className="mt-1 text-xs text-muted-foreground dark:text-gray-400">
            {data.length} de {array.getCapacity()} elementos
          </div>
        </div>

        {/* Visualización */}
        <div className="mt-4">
          <ArrayVisual 
            data={data} 
            highlightIndex={iteratorHighlight !== null ? iteratorHighlight : highlightIndex} 
            searchIndex={searchIndex}
          />
        </div>

        {/* Controles del iterador */}
        <div className="mt-4 space-y-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
          <h4 className="text-sm font-medium text-purple-700 dark:text-purple-400">Iterador (didáctico)</h4>
          <div className="flex gap-2">
            <button onClick={startIterator} className="px-3 py-1.5 border border-purple-300 dark:border-purple-700 rounded text-sm bg-white dark:bg-gray-800 hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-colors">Iniciar</button>
            <button onClick={iterPrev} className="px-3 py-1.5 border border-purple-300 dark:border-purple-700 rounded text-sm bg-white dark:bg-gray-800 hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-colors">Prev</button>
            <button onClick={iterNext} className="px-3 py-1.5 border border-purple-300 dark:border-purple-700 rounded text-sm bg-white dark:bg-gray-800 hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-colors">Next</button>
            <button onClick={iterReset} className="px-3 py-1.5 border border-purple-300 dark:border-purple-700 rounded text-sm bg-white dark:bg-gray-800 hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-colors">Reset</button>
          </div>
          <div className="text-xs text-purple-600 dark:text-purple-400">
            {iterator ? (
              <>
                índice: {iterator.index >= 0 ? iterator.index : "(antes)"} —{" "}
                valor: {iterator.current() !== null ? `${iterator.current()}` : "(ninguno)"}
              </>
            ) : (
              <span>Iterador no iniciado</span>
            )}
          </div>
          <div className="text-[10px] text-purple-600/80 dark:text-purple-400/80">
            Usa Next/Prev para recorrer la snapshot del arreglo. Al iniciar el iterador se crea una foto fija (no se actualiza automáticamente: pulsa Iniciar de nuevo para sincronizar).
          </div>
        </div>

        {/* Historial */}
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground dark:text-gray-400">Historial</div>
            <button
              className="text-xs text-muted-foreground hover:underline dark:text-gray-400"
              onClick={() => setLog([])}
            >
              Limpiar
            </button>
          </div>

          <div className="mt-2 max-h-40 overflow-auto">
            <ul className="space-y-2 text-sm">
              {log.length === 0 ? (
                <li className="text-sm text-slate-500 dark:text-gray-500">No hay acciones aún</li>
              ) : (
                log.map((l, i) => (
                  <li key={i} className="text-slate-700 dark:text-gray-300">• {l}</li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
