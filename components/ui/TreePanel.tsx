// components/ui/TreePanel.tsx
"use client";
import React, { useState, useEffect } from "react";
import BinaryTree, { TreeKind } from "../../lib/treeModel";
import { TreeIterator, TraversalOrder } from "../../lib/treeIterator";
import { TreeVisual } from "./TreeVisual";
import { TreeComplexityPanel } from "./TreeComplexityPanel";
import { Button } from "./button";
import { Card } from "./card";
import {
  GitBranch,
  Plus,
  Minus,
  RotateCcw,
  Search,
  ArrowRight,
  Trash2,
} from "lucide-react";

interface Props {
  initialKind?: TreeKind;
}

export const TreePanel: React.FC<Props> = ({
  initialKind = TreeKind.BST,
}) => {
  const [tree] = useState(() => new BinaryTree<number>(initialKind));
  const [kind, setKind] = useState(initialKind);
  const [inputValue, setInputValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const [size, setSize] = useState(0);
  const [treeHeight, setTreeHeight] = useState(0);
  const [root, setRoot] = useState(tree.getRoot());

  // Iterator state
  const [iterator, setIterator] = useState<TreeIterator<number> | null>(null);
  const [traversalOrder, setTraversalOrder] = useState(TraversalOrder.InOrder);
  const [highlightNode, setHighlightNode] = useState<any>(null);
  const [iteratorValue, setIteratorValue] = useState<number | null>(null);
  const [traversalSequence, setTraversalSequence] = useState<number[]>([]);

  useEffect(() => {
    const unsubInserted = tree.on("inserted", (payload) => {
      setLog((l) => [`✓ Insertado: ${payload.value}`, ...l]);
      updateView();
    });

    const unsubRemoved = tree.on("removed", (payload) => {
      setLog((l) => [`✓ Eliminado: ${payload.value}`, ...l]);
      updateView();
    });

    const unsubCleared = tree.on("cleared", () => {
      setLog((l) => ["✓ Árbol limpiado", ...l]);
      updateView();
    });

    const unsubBalanced = tree.on("balanced", (payload) => {
      setLog((l) => [`✓ Árbol convertido a ${payload.kind}`, ...l]);
      updateView();
    });

    updateView();

    return () => {
      unsubInserted();
      unsubRemoved();
      unsubCleared();
      unsubBalanced();
    };
  }, [tree]);

  const updateView = () => {
    setSize(tree.size());
    setTreeHeight(tree.getTreeHeight());
    setRoot(tree.getRoot());
  };

  const handleInsert = () => {
    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setLog((l) => [`✗ Valor inválido: ${inputValue}`, ...l]);
      return;
    }

    tree.insert(value);
    setInputValue("");

    // Reset iterator if active
    if (iterator) {
      const newIt = new TreeIterator(tree, traversalOrder);
      setIterator(newIt);
      setTraversalSequence(newIt.getValues());
      setHighlightNode(null);
      setIteratorValue(null);
    }
  };

  const handleDelete = () => {
    const value = parseFloat(searchValue);
    if (isNaN(value)) {
      setLog((l) => [`✗ Valor inválido: ${searchValue}`, ...l]);
      return;
    }

    tree.delete(value);
    setSearchValue("");

    // Reset iterator if active
    if (iterator) {
      const newIt = new TreeIterator(tree, traversalOrder);
      setIterator(newIt);
      setTraversalSequence(newIt.getValues());
      setHighlightNode(null);
      setIteratorValue(null);
    }
  };

  const handleSearch = () => {
    const value = parseFloat(searchValue);
    if (isNaN(value)) {
      setLog((l) => [`✗ Valor inválido: ${searchValue}`, ...l]);
      return;
    }

    const node = tree.search(value);
    if (!node) {
      setLog((l) => [`✗ ${value} no encontrado`, ...l]);
      setHighlightNode(null);
    } else {
      setLog((l) => [`✓ ${value} encontrado`, ...l]);
      setHighlightNode(node);
      setTimeout(() => setHighlightNode(null), 3000);
    }
  };

  const handleClear = () => {
    tree.clear();
    setIterator(null);
    setHighlightNode(null);
    setIteratorValue(null);
    setTraversalSequence([]);
  };

  const handleChangeKind = (newKind: TreeKind) => {
    tree.changeKind(newKind);
    setKind(newKind);
    setIterator(null);
    setHighlightNode(null);
    setIteratorValue(null);
    setTraversalSequence([]);
    updateView();
  };

  // Iterator controls
  const startIterator = () => {
    const it = new TreeIterator(tree, traversalOrder);
    setIterator(it);
    setTraversalSequence(it.getValues());
    setHighlightNode(null);
    setIteratorValue(null);
    setLog((l) => [
      `✓ Iterador iniciado (${getTraversalName(traversalOrder)})`,
      ...l,
    ]);
  };

  const iteratorFirst = () => {
    if (!iterator) return;
    const value = iterator.first();
    setIteratorValue(value);
    setHighlightNode(iterator.getCurrentNode());
    setLog((l) => [`→ Primer elemento: ${value}`, ...l]);
  };

  const iteratorNext = () => {
    if (!iterator) return;
    const value = iterator.next();
    setIteratorValue(value);
    setHighlightNode(iterator.getCurrentNode());
    if (value === null) {
      setLog((l) => [`→ Fin del recorrido`, ...l]);
    } else {
      setLog((l) => [`→ Siguiente: ${value}`, ...l]);
    }
  };

  const iteratorPrev = () => {
    if (!iterator) return;
    const value = iterator.prev();
    setIteratorValue(value);
    setHighlightNode(iterator.getCurrentNode());
    if (value === null) {
      setLog((l) => [`→ Inicio del recorrido`, ...l]);
    } else {
      setLog((l) => [`→ Anterior: ${value}`, ...l]);
    }
  };

  const iteratorReset = () => {
    if (!iterator) return;
    iterator.reset();
    setHighlightNode(null);
    setIteratorValue(null);
    setLog((l) => ["✓ Iterador reiniciado", ...l]);
  };

  const handleChangeTraversal = (newOrder: TraversalOrder) => {
    setTraversalOrder(newOrder);
    if (iterator) {
      iterator.changeOrder(newOrder);
      setTraversalSequence(iterator.getValues());
      setHighlightNode(iterator.getCurrentNode());
      setLog((l) => [`✓ Orden cambiado a ${getTraversalName(newOrder)}`, ...l]);
    }
  };

  const getTraversalName = (order: TraversalOrder): string => {
    switch (order) {
      case TraversalOrder.PreOrder:
        return "Pre-orden";
      case TraversalOrder.InOrder:
        return "In-orden";
      case TraversalOrder.PostOrder:
        return "Post-orden";
      case TraversalOrder.LevelOrder:
        return "Por niveles";
      default:
        return "Desconocido";
    }
  };

  const handleQuickInsert = (values: number[]) => {
    values.forEach((v) => tree.insert(v));
    setLog((l) => [`✓ Insertados: ${values.join(", ")}`, ...l]);
    if (iterator) {
      const newIt = new TreeIterator(tree, traversalOrder);
      setIterator(newIt);
      setTraversalSequence(newIt.getValues());
    }
  };

  return (
    <div className="space-y-6">
      {/* Panel de Complejidad */}
      <TreeComplexityPanel kind={kind} />
      
      {/* Type selector */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <GitBranch className="w-5 h-5" />
          Tipo de Árbol
        </h3>
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => handleChangeKind(TreeKind.BST)}
            variant={kind === TreeKind.BST ? "default" : "outline"}
            size="sm"
          >
            BST (Binario de Búsqueda)
          </Button>
          <Button
            onClick={() => handleChangeKind(TreeKind.AVL)}
            variant={kind === TreeKind.AVL ? "default" : "outline"}
            size="sm"
          >
            AVL (Auto-balanceado)
          </Button>
          <Button
            onClick={() => handleChangeKind(TreeKind.Complete)}
            variant={kind === TreeKind.Complete ? "default" : "outline"}
            size="sm"
          >
            Completo
          </Button>
        </div>
      </Card>

      {/* Visualization */}
      <Card className="p-6">
        <TreeVisual root={root} highlightNode={highlightNode} />
        <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <div>Nodos: {size} | Altura: {treeHeight}</div>
        </div>
      </Card>

      {/* Quick insert */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Inserción Rápida</h3>
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => handleQuickInsert([50, 30, 70, 20, 40, 60, 80])}
            size="sm"
            variant="outline"
          >
            ⚖️ Balanceado
          </Button>
          <Button
            onClick={() => handleQuickInsert([1, 2, 3, 4, 5, 6, 7])}
            size="sm"
            variant="outline"
          >
            📈 Secuencial
          </Button>
          <Button
            onClick={() => handleQuickInsert([10, 5, 15, 2, 7, 12, 20])}
            size="sm"
            variant="outline"
          >
            🎲 Aleatorio
          </Button>
          <Button
            onClick={() => handleQuickInsert([100, 50, 150, 25, 75, 125, 175, 10, 30, 60, 90])}
            size="sm"
            variant="outline"
          >
            🌳 Árbol Grande
          </Button>
        </div>
      </Card>

      {/* Insert controls */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Insertar Nodo
        </h3>
        <div className="flex gap-2">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleInsert()}
            placeholder="Valor numérico"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Button onClick={handleInsert} disabled={!inputValue.trim()}>
            Insertar
          </Button>
        </div>
      </Card>

      {/* Search and delete controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Search className="w-5 h-5" />
            Buscar Nodo
          </h3>
          <div className="flex gap-2">
            <input
              type="number"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Buscar valor"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button onClick={handleSearch} size="sm" disabled={!searchValue.trim()}>
              Buscar
            </Button>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Minus className="w-5 h-5" />
            Eliminar
          </h3>
          <div className="flex gap-2">
            <Button
              onClick={handleDelete}
              size="sm"
              variant="outline"
              disabled={!searchValue.trim() || size === 0}
            >
              Eliminar Valor
            </Button>
            <Button
              onClick={handleClear}
              size="sm"
              variant="destructive"
              disabled={size === 0}
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Limpiar
            </Button>
          </div>
        </Card>
      </div>

      {/* Traversal order selector */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <RotateCcw className="w-5 h-5" />
          Tipo de Recorrido
        </h3>
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => handleChangeTraversal(TraversalOrder.PreOrder)}
            variant={traversalOrder === TraversalOrder.PreOrder ? "default" : "outline"}
            size="sm"
          >
            Pre-orden (Raíz-Izq-Der)
          </Button>
          <Button
            onClick={() => handleChangeTraversal(TraversalOrder.InOrder)}
            variant={traversalOrder === TraversalOrder.InOrder ? "default" : "outline"}
            size="sm"
          >
            In-orden (Izq-Raíz-Der)
          </Button>
          <Button
            onClick={() => handleChangeTraversal(TraversalOrder.PostOrder)}
            variant={traversalOrder === TraversalOrder.PostOrder ? "default" : "outline"}
            size="sm"
          >
            Post-orden (Izq-Der-Raíz)
          </Button>
          <Button
            onClick={() => handleChangeTraversal(TraversalOrder.LevelOrder)}
            variant={traversalOrder === TraversalOrder.LevelOrder ? "default" : "outline"}
            size="sm"
          >
            Por Niveles
          </Button>
        </div>
      </Card>

      {/* Iterator controls */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <ArrowRight className="w-5 h-5" />
          Iterador
        </h3>
        <div className="space-y-3">
          <div className="flex gap-2 flex-wrap">
            {!iterator ? (
              <Button onClick={startIterator} size="sm" disabled={size === 0}>
                Iniciar Iterador
              </Button>
            ) : (
              <>
                <Button onClick={iteratorFirst} size="sm" variant="outline">
                  Primero
                </Button>
                <Button onClick={iteratorPrev} size="sm" variant="outline">
                  Anterior
                </Button>
                <Button onClick={iteratorNext} size="sm" variant="outline">
                  Siguiente
                </Button>
                <Button onClick={iteratorReset} size="sm" variant="outline">
                  Reiniciar
                </Button>
              </>
            )}
          </div>
          {iterator && (
            <>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Valor actual: {iteratorValue !== null ? iteratorValue : "null"} |
                Posición: {iterator.getCurrentIndex() + 1} de{" "}
                {iterator.getCount()}
              </div>
              {traversalSequence.length > 0 && (
                <div className="text-sm">
                  <strong>Secuencia ({getTraversalName(traversalOrder)}):</strong>
                  <div className="mt-1 p-2 bg-gray-50 dark:bg-gray-800 rounded font-mono text-gray-900 dark:text-gray-100">
                    {traversalSequence.join(" → ")}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </Card>

      {/* Log */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Registro de Operaciones</h3>
        <div className="bg-gray-50 dark:bg-gray-800 rounded p-3 max-h-40 overflow-y-auto font-mono text-sm">
          {log.length === 0 ? (
            <div className="text-gray-400">Sin operaciones</div>
          ) : (
            log.map((entry, idx) => (
              <div key={idx} className="text-gray-700 dark:text-gray-300">
                {entry}
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};
