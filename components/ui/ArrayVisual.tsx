// components/ui/ArrayVisual.tsx
'use client';

import { motion } from 'framer-motion';

type Props = {
  data: any[];
  highlightIndex?: number | null;
  searchIndex?: number | null;
  className?: string;
};

export default function ArrayVisual({ data, highlightIndex, searchIndex, className }: Props) {
  if (data.length === 0) {
    return (
      <div className={`flex items-center justify-center p-8 border-2 border-dashed border-purple-300 dark:border-purple-700 rounded-lg bg-purple-50/50 dark:bg-purple-900/10 ${className || ''}`}>
        <p className="text-purple-600 dark:text-purple-400 text-sm">
          El arreglo está vacío. Agrega elementos para visualizar.
        </p>
      </div>
    );
  }

  return (
    <div className={`p-4 ${className || ''}`}>
      <div className="flex flex-wrap gap-2 items-end">
        {data.map((value, index) => {
          const isHighlighted = highlightIndex === index;
          const isSearchResult = searchIndex === index;
          
          return (
            <motion.div
              key={index}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col items-center gap-1"
            >
              {/* Índice arriba */}
              <div className="text-[10px] text-purple-500 dark:text-purple-400 font-mono">
                [{index}]
              </div>
              
              {/* Celda del array */}
              <motion.div
                animate={{
                  scale: isHighlighted || isSearchResult ? 1.1 : 1,
                  backgroundColor: isSearchResult 
                    ? 'rgb(34, 197, 94)' // green
                    : isHighlighted 
                    ? 'rgb(168, 85, 247)' // purple
                    : 'rgb(255, 255, 255)'
                }}
                className={`
                  w-16 h-16 flex items-center justify-center
                  border-2 rounded-md shadow-sm
                  font-mono font-bold text-sm
                  transition-all duration-300
                  ${isSearchResult 
                    ? 'border-green-500 text-white dark:border-green-400' 
                    : isHighlighted 
                    ? 'border-purple-500 text-white dark:border-purple-400'
                    : 'border-purple-300 text-purple-700 dark:border-purple-700 dark:text-purple-300 dark:bg-gray-800'
                  }
                `}
              >
                {String(value)}
              </motion.div>
              
              {/* Memoria address (simulada) */}
              <div className="text-[9px] text-gray-400 dark:text-gray-600 font-mono">
                0x{(1000 + index * 4).toString(16).toUpperCase()}
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Leyenda */}
      <div className="mt-4 flex gap-4 text-xs">
        {highlightIndex !== null && highlightIndex !== undefined && (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 dark:bg-purple-600 rounded border border-purple-600 dark:border-purple-500"></div>
            <span className="text-gray-600 dark:text-gray-400">Operación actual</span>
          </div>
        )}
        {searchIndex !== null && searchIndex !== undefined && searchIndex >= 0 && (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 dark:bg-green-600 rounded border border-green-600 dark:border-green-500"></div>
            <span className="text-gray-600 dark:text-gray-400">Elemento encontrado</span>
          </div>
        )}
      </div>
      
      {/* Información de memoria contigua */}
      <div className="mt-3 p-2 bg-purple-50 dark:bg-purple-900/20 rounded border border-purple-200 dark:border-purple-800">
        <p className="text-xs text-purple-700 dark:text-purple-400">
          💡 <strong>Memoria Contigua:</strong> Los elementos están uno después del otro en memoria (direcciones consecutivas).
          Esto permite acceso O(1) por índice: <code className="bg-purple-100 dark:bg-purple-900/40 px-1 rounded">base_address + (index × element_size)</code>
        </p>
      </div>
    </div>
  );
}
