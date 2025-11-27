// components/ui/ListVisual.tsx
"use client";
import React from "react";
import { ListType } from "../../lib/linkedLists";
import { motion } from "framer-motion";
import { List } from "lucide-react";

interface Props {
  head: any;
  kind: ListType;
  highlightIndex?: number | null;
  size: number;
}

export const ListVisual: React.FC<Props> = ({ head, kind, highlightIndex, size }) => {
  const nodes: any[] = [];
  let current = head;
  let iterations = 0;
  const maxIterations = size;

  // Recorrer la lista para obtener todos los nodos
  while (current && iterations < maxIterations) {
    nodes.push(current);
    current = current.next;
    iterations++;
  }

  const isDouble = kind === ListType.Doubly;
  const isCircular = kind === ListType.Circular;

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex items-center justify-center min-h-[200px] p-8">
        {nodes.length === 0 ? (
          <div className="text-center text-gray-400 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border-2 border-dashed border-gray-300 p-8">
            <List className="w-16 h-16 mx-auto mb-2 opacity-30" />
            <p className="text-lg">Lista vacía</p>
            <p className="text-sm mt-1">Inserta elementos para comenzar</p>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            {/* Head indicator */}
            <div className="flex flex-col items-center">
              <span className="text-xs text-gray-500 mb-2">HEAD</span>
              <motion.div
                className="w-2 h-2 bg-blue-500 rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              />
            </div>

            {/* Nodes */}
            {nodes.map((node, idx) => (
              <React.Fragment key={idx}>
                {/* Node box */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative flex flex-col items-center ${
                    highlightIndex === idx ? 'z-10' : ''
                  }`}
                >
                  {/* Previous pointer (for double linked list) */}
                  {isDouble && idx > 0 && (
                    <div className="absolute -left-8 top-1/2 transform -translate-y-1/2">
                      <svg width="32" height="20" className="overflow-visible">
                        <defs>
                          <marker
                            id={`arrowhead-prev-${idx}`}
                            markerWidth="10"
                            markerHeight="10"
                            refX="9"
                            refY="3"
                            orient="auto"
                          >
                            <polygon
                              points="0 0, 10 3, 0 6"
                              fill="#9ca3af"
                            />
                          </marker>
                        </defs>
                        <line
                          x1="32"
                          y1="14"
                          x2="2"
                          y2="14"
                          stroke="#9ca3af"
                          strokeWidth="2"
                          markerEnd={`url(#arrowhead-prev-${idx})`}
                        />
                      </svg>
                    </div>
                  )}

                  <div
                    className={`
                      relative border-2 rounded-lg p-4 min-w-[80px] bg-white
                      transition-all duration-300
                      ${
                        highlightIndex === idx
                          ? 'border-yellow-400 shadow-lg shadow-yellow-200 scale-110'
                          : 'border-gray-300'
                      }
                    `}
                  >
                    <div className="text-center font-mono font-bold text-lg">
                      {node.value}
                    </div>
                    <div className="text-center text-xs text-gray-500 mt-1">
                      [{idx}]
                    </div>
                  </div>
                </motion.div>

                {/* Next arrow */}
                {idx < nodes.length - 1 && (
                  <div className="flex flex-col items-center">
                    <svg width="40" height="20">
                      <defs>
                        <marker
                          id={`arrowhead-next-${idx}`}
                          markerWidth="10"
                          markerHeight="10"
                          refX="9"
                          refY="3"
                          orient="auto"
                        >
                          <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                        </marker>
                      </defs>
                      <line
                        x1="2"
                        y1="10"
                        x2="38"
                        y2="10"
                        stroke="#3b82f6"
                        strokeWidth="2"
                        markerEnd={`url(#arrowhead-next-${idx})`}
                      />
                    </svg>
                    <span className="text-xs text-blue-600 mt-1">next</span>
                  </div>
                )}

                {/* Circular arrow (last node pointing to first) */}
                {isCircular && idx === nodes.length - 1 && nodes.length > 1 && (
                  <div className="relative ml-4">
                    <svg width="60" height="80" className="overflow-visible">
                      <defs>
                        <marker
                          id="arrowhead-circular"
                          markerWidth="10"
                          markerHeight="10"
                          refX="9"
                          refY="3"
                          orient="auto"
                        >
                          <polygon points="0 0, 10 3, 0 6" fill="#10b981" />
                        </marker>
                      </defs>
                      <path
                        d="M 0 40 Q 30 0, 60 40"
                        stroke="#10b981"
                        strokeWidth="2"
                        fill="none"
                        markerEnd="url(#arrowhead-circular)"
                      />
                    </svg>
                    <span className="absolute top-0 left-1/2 transform -translate-x-1/2 text-xs text-green-600">
                      circular
                    </span>
                  </div>
                )}
              </React.Fragment>
            ))}

            {/* Tail indicator */}
            <div className="flex flex-col items-center ml-4">
              <span className="text-xs text-gray-500 mb-2">TAIL</span>
              <motion.div
                className="w-2 h-2 bg-red-500 rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-blue-600"></div>
          <span>next</span>
        </div>
        {isDouble && (
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-gray-400"></div>
            <span>prev</span>
          </div>
        )}
        {isCircular && (
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-green-600"></div>
            <span>circular</span>
          </div>
        )}
      </div>
    </div>
  );
};
