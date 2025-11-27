// components/ui/ListPanel.tsx
"use client";
import React, { useState, useEffect } from "react";
import { createLinkedList, ListType, ILinkedList } from "../../lib/linkedLists";
import { ListVisual } from "./ListVisual";
import { ListComplexityPanel } from "./ListComplexityPanel";
import { Button } from "./button";
import { Card } from "./card";
import { 
  List, 
  Plus, 
  Minus, 
  ArrowRight, 
  ArrowLeft, 
  RotateCcw,
  Search
} from "lucide-react";

interface Props {
  initialType?: ListType;
}

export const ListPanel: React.FC<Props> = ({
  initialType = ListType.Singly,
}) => {
  const [list, setList] = useState<ILinkedList<string>>(() => createLinkedList<string>(initialType));
  const [type, setType] = useState<ListType>(initialType);
  const [inputValue, setInputValue] = useState("");
  const [insertPosition, setInsertPosition] = useState<"head" | "tail" | "index">("tail");
  const [indexValue, setIndexValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const [data, setData] = useState<string[]>([]);
  const [size, setSize] = useState(0);
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);

  const updateView = () => {
    setData(list.toArray());
    setSize(list.size());
  };

  useEffect(() => {
    updateView();
  }, [list]);

  const handleInsert = () => {
    if (!inputValue.trim()) return;

    try {
      const value = inputValue.trim();
      if (insertPosition === "head") {
        list.insertAtHead(value);
        setLog((l) => [`✓ Insertado "${value}" al inicio`, ...l]);
      } else if (insertPosition === "tail") {
        list.insertAtTail(value);
        setLog((l) => [`✓ Insertado "${value}" al final`, ...l]);
      } else {
        const idx = parseInt(indexValue);
        if (isNaN(idx) || idx < 0 || idx > list.size()) {
          setLog((l) => [`✗ Índice inválido: ${indexValue}`, ...l]);
          return;
        }
        list.insertAt(idx, value);
        setLog((l) => [`✓ Insertado "${value}" en índice ${idx}`, ...l]);
      }
      setInputValue("");
      setIndexValue("");
      updateView();
    } catch (error: any) {
      setLog((l) => [`✗ Error: ${error.message}`, ...l]);
    }
  };

  const handleRemove = (position: "head" | "tail") => {
    try {
      const value = position === "head" 
        ? list.removeFromHead() 
        : list.removeFromTail();
      
      if (value === null) {
        setLog((l) => [`✗ Lista vacía`, ...l]);
      } else {
        setLog((l) => [`✓ Eliminado "${value}" del ${position === "head" ? "inicio" : "final"}`, ...l]);
        updateView();
      }
    } catch (error: any) {
      setLog((l) => [`✗ Error: ${error.message}`, ...l]);
    }
  };

  const handleSearch = () => {
    if (!searchValue.trim()) return;
    const index = list.find(searchValue.trim());
    if (index === -1) {
      setLog((l) => [`✗ "${searchValue}" no encontrado`, ...l]);
      setHighlightIndex(null);
    } else {
      setLog((l) => [`✓ "${searchValue}" encontrado en índice ${index}`, ...l]);
      setHighlightIndex(index);
      setTimeout(() => setHighlightIndex(null), 3000);
    }
  };

  const handleClear = () => {
    list.clear();
    setLog((l) => ["✓ Lista limpiada", ...l]);
    setHighlightIndex(null);
    updateView();
  };

  const handleChangeType = (newType: ListType) => {
    const currentData = list.toArray();
    const newList = createLinkedList<string>(newType);
    currentData.forEach(v => newList.insertAtTail(v));
    setList(newList);
    setType(newType);
    const typeNames = {
      [ListType.Singly]: 'Simple',
      [ListType.Doubly]: 'Doblemente Enlazada',
      [ListType.Circular]: 'Circular'
    };
    setLog((l) => [`✓ Tipo cambiado a ${typeNames[newType]}`, ...l]);
    setHighlightIndex(null);
    updateView();
  };

  const handleQuickInsert = (values: string[]) => {
    values.forEach(v => list.insertAtTail(v));
    setLog((l) => [`✓ Insertados: ${values.join(', ')}`, ...l]);
    updateView();
  };

  const handleReverse = () => {
    list.reverse();
    setLog((l) => [`✓ Lista invertida`, ...l]);
    updateView();
  };

  return (
    <div className="space-y-6">
      {/* Type selector */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <List className="w-5 h-5" />
          Tipo de Lista
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <Button
            onClick={() => handleChangeType(ListType.Singly)}
            variant={type === ListType.Singly ? "default" : "outline"}
            size="sm"
            className="w-full"
          >
            Simple (→)
          </Button>
          <Button
            onClick={() => handleChangeType(ListType.Doubly)}
            variant={type === ListType.Doubly ? "default" : "outline"}
            size="sm"
            className="w-full"
          >
            Doble (⇄)
          </Button>
          <Button
            onClick={() => handleChangeType(ListType.Circular)}
            variant={type === ListType.Circular ? "default" : "outline"}
            size="sm"
            className="w-full"
          >
            Circular (↺)
          </Button>
        </div>
      </Card>

      {/* Visualization */}
      <Card className="p-6">
        <ListVisual
          head={list.getHead()}
          kind={type}
          highlightIndex={highlightIndex}
          size={size}
        />
        <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
          Tamaño: {size} elementos
        </div>
      </Card>

      {/* Complexity Panel */}
      <ListComplexityPanel kind={type} />

      {/* Quick insert */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Inserción Rápida</h3>
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => handleQuickInsert(['A', 'B', 'C', 'D', 'E'])}
            size="sm"
            variant="outline"
          >
            A-E
          </Button>
          <Button
            onClick={() => handleQuickInsert(['1', '2', '3', '4', '5'])}
            size="sm"
            variant="outline"
          >
            1-5
          </Button>
          <Button
            onClick={() => handleQuickInsert(['Alpha', 'Beta', 'Gamma'])}
            size="sm"
            variant="outline"
          >
            Griego
          </Button>
        </div>
      </Card>

      {/* Insert controls */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Insertar Elemento
        </h3>
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleInsert()}
              placeholder="Valor a insertar"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              onClick={() => {
                setInsertPosition("head");
                handleInsert();
              }}
              size="sm"
              variant="outline"
              disabled={!inputValue.trim()}
            >
              Al Inicio
            </Button>
            <Button
              onClick={() => {
                setInsertPosition("tail");
                handleInsert();
              }}
              size="sm"
              disabled={!inputValue.trim()}
            >
              Al Final
            </Button>
            <div className="flex gap-1">
              <input
                type="number"
                value={indexValue}
                onChange={(e) => setIndexValue(e.target.value)}
                placeholder="Índice"
                className="w-20 px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button
                onClick={() => {
                  setInsertPosition("index");
                  handleInsert();
                }}
                size="sm"
                variant="outline"
                disabled={!inputValue.trim() || !indexValue}
              >
                En Índice
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Remove and search controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Minus className="w-5 h-5" />
            Eliminar
          </h3>
          <div className="flex gap-2">
            <Button
              onClick={() => handleRemove("head")}
              size="sm"
              variant="outline"
              disabled={size === 0}
            >
              Del Inicio
            </Button>
            <Button
              onClick={() => handleRemove("tail")}
              size="sm"
              variant="outline"
              disabled={size === 0}
            >
              Del Final
            </Button>
            <Button
              onClick={handleClear}
              size="sm"
              variant="destructive"
              disabled={size === 0}
            >
              Limpiar Todo
            </Button>
            <Button
              onClick={handleReverse}
              size="sm"
              variant="outline"
              disabled={size === 0}
            >
              Invertir
            </Button>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Search className="w-5 h-5" />
            Buscar
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Buscar valor"
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button onClick={handleSearch} size="sm" disabled={!searchValue.trim()}>
              Buscar
            </Button>
          </div>
        </Card>
      </div>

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
