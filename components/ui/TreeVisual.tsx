// components/ui/TreeVisual.tsx
"use client";
import React, { useEffect, useRef } from "react";
import { TreeNode } from "../../lib/treeModel";
import { motion } from "framer-motion";
import { GitBranch } from "lucide-react";

interface NodePosition {
  node: TreeNode<any>;
  x: number;
  y: number;
  level: number;
}

interface Props {
  root: TreeNode<any> | null;
  highlightNode?: TreeNode<any> | null;
}

export const TreeVisual: React.FC<Props> = ({ root, highlightNode }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [positions, setPositions] = React.useState<NodePosition[]>([]);
  const [dimensions, setDimensions] = React.useState({ width: 800, height: 600 });

  useEffect(() => {
    if (!root) {
      setPositions([]);
      return;
    }

    const nodePositions: NodePosition[] = [];
    const levelWidth: Map<number, number> = new Map();
    
    // Calculate tree dimensions
    const getTreeWidth = (node: TreeNode<any> | null, level: number): number => {
      if (!node) return 0;
      levelWidth.set(level, (levelWidth.get(level) || 0) + 1);
      const leftWidth = getTreeWidth(node.left, level + 1);
      const rightWidth = getTreeWidth(node.right, level + 1);
      return 1 + leftWidth + rightWidth;
    };

    const treeWidth = getTreeWidth(root, 0);
    const maxWidth = Math.max(...Array.from(levelWidth.values()));
    
    // Position nodes
    const positionNodes = (
      node: TreeNode<any> | null,
      x: number,
      y: number,
      level: number,
      horizontalSpacing: number
    ) => {
      if (!node) return;

      nodePositions.push({ node, x, y, level });

      const verticalSpacing = 80;
      const nextY = y + verticalSpacing;

      if (node.left) {
        positionNodes(
          node.left,
          x - horizontalSpacing / 2,
          nextY,
          level + 1,
          horizontalSpacing / 2
        );
      }

      if (node.right) {
        positionNodes(
          node.right,
          x + horizontalSpacing / 2,
          nextY,
          level + 1,
          horizontalSpacing / 2
        );
      }
    };

    const initialSpacing = Math.max(300, maxWidth * 60);
    const width = Math.max(800, initialSpacing * 1.2);
    const height = Math.max(400, (levelWidth.size + 1) * 80 + 100);
    
    setDimensions({ width, height });
    positionNodes(root, width / 2, 50, 0, initialSpacing);
    setPositions(nodePositions);
  }, [root]);

  if (!root) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 dark:text-gray-500 text-lg bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
        <div className="text-center">
          <GitBranch className="w-16 h-16 mx-auto mb-2 opacity-30" />
          <p>Árbol vacío</p>
          <p className="text-sm mt-1">Inserta valores para comenzar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        className="mx-auto"
      >
        {/* Draw edges first */}
        {positions.map((pos, idx) => (
          <React.Fragment key={`edges-${idx}`}>
            {pos.node.left && (
              <line
                x1={pos.x}
                y1={pos.y}
                x2={
                  positions.find((p) => p.node === pos.node.left)?.x || pos.x
                }
                y2={
                  positions.find((p) => p.node === pos.node.left)?.y || pos.y
                }
                stroke="#94a3b8"
                strokeWidth="2"
                className="transition-all duration-300"
              />
            )}
            {pos.node.right && (
              <line
                x1={pos.x}
                y1={pos.y}
                x2={
                  positions.find((p) => p.node === pos.node.right)?.x || pos.x
                }
                y2={
                  positions.find((p) => p.node === pos.node.right)?.y || pos.y
                }
                stroke="#94a3b8"
                strokeWidth="2"
                className="transition-all duration-300"
              />
            )}
          </React.Fragment>
        ))}

        {/* Draw nodes */}
        {positions.map((pos, idx) => {
          const isHighlighted = highlightNode === pos.node;
          return (
            <g key={`node-${idx}`}>
              <motion.circle
                cx={pos.x}
                cy={pos.y}
                r="25"
                fill={isHighlighted ? "#fbbf24" : "#ffffff"}
                stroke={isHighlighted ? "#f59e0b" : "#3b82f6"}
                strokeWidth={isHighlighted ? "3" : "2"}
                className="transition-all duration-300"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              />
              <text
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="font-bold text-sm pointer-events-none"
                fill={isHighlighted ? "#000" : "#1f2937"}
              >
                {String(pos.node.value)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
