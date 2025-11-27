import { useCallback, useRef, useState } from "react";
import {
  IQueue,
  QueueItem,
  QueueKind,
  SimpleShiftQueue,
  SimpleIndexQueue,
  CircularQueue,
  PriorityQueue,
  HeapSwapEvent,
} from "./queueModel";

export interface QueueAction {
  op: "enqueue" | "dequeue" | "peekFront" | "peekRear" | "clear" | "mode";
  value?: string | number;
  priority?: number;
  timestamp: number;
  result?: string;
  details?: string;
}

interface UseQueueOptions {
  kind: QueueKind;
  capacity: number;
  priorityModeIsMin?: boolean;
}

export function useQueue<T = string>({
  kind,
  capacity,
  priorityModeIsMin = true,
}: UseQueueOptions) {
  const [version, setVersion] = useState(0);
  const [history, setHistory] = useState<QueueAction[]>([]);
  const [isMin, setIsMin] = useState(priorityModeIsMin);
  const queueRef = useRef<IQueue<T>>(createQueue<T>(kind, capacity, isMin));

  const recreate = useCallback(
    (newKind: QueueKind, newCap: number) => {
      queueRef.current = createQueue<T>(newKind, newCap, isMin);
      setHistory([]);
      setVersion((v) => v + 1);
    },
    [isMin]
  );

  const togglePriorityMode = useCallback(() => {
    if (queueRef.current instanceof PriorityQueue) {
      const newMode = !isMin;
      queueRef.current.setMode(newMode);
      setIsMin(newMode);
      setHistory((h) => [
        {
          op: "mode",
          timestamp: Date.now(),
          result: "ok",
          details: newMode ? "Modo Min" : "Modo Max",
        },
        ...h,
      ]);
      setVersion((v) => v + 1);
    }
  }, [isMin]);

  const enqueue = useCallback(
    (value: T, priority?: number) => {
      const item: QueueItem<T> = { value, priority, _flash: true };
      const ok = queueRef.current.enqueue(item);
      setHistory((h) => [
        {
          op: "enqueue",
            value: (value as any)?.toString(),
          priority,
          timestamp: Date.now(),
          result: ok ? "ok" : "cola llena",
        },
        ...h,
      ]);
      if (ok) setVersion((v) => v + 1);
      return ok;
    },
    []
  );

  const dequeue = useCallback(() => {
    const item = queueRef.current.dequeue();
    setHistory((h) => [
      {
        op: "dequeue",
        value: item?.value as any,
        priority: item?.priority,
        timestamp: Date.now(),
        result: item ? "ok" : "cola vacía",
      },
      ...h,
    ]);
    if (item) setVersion((v) => v + 1);
    return item;
  }, []);

  const peekFront = useCallback(() => {
    const item = queueRef.current.peekFront();
    setHistory((h) => [
      {
        op: "peekFront",
        value: item?.value as any,
        priority: item?.priority,
        timestamp: Date.now(),
        result: item ? "ok" : "vacía",
      },
      ...h,
    ]);
    return item;
  }, []);

  const peekRear = useCallback(() => {
    const item = queueRef.current.peekRear();
    setHistory((h) => [
      {
        op: "peekRear",
        value: item?.value as any,
        priority: item?.priority,
        timestamp: Date.now(),
        result: item ? "ok" : "vacía",
      },
      ...h,
    ]);
    return item;
  }, []);

  const clear = useCallback(() => {
    queueRef.current.clear();
    setHistory((h) => [
      {
        op: "clear",
        timestamp: Date.now(),
        result: "ok",
      },
      ...h,
    ]);
    setVersion((v) => v + 1);
  }, []);

  const dataArray = queueRef.current.toArray();

  // Eventos de swaps (solo priority)
  const swapEvents: HeapSwapEvent[] =
    queueRef.current instanceof PriorityQueue
      ? queueRef.current.getSwapEvents()
      : [];

  return {
    kind: queueRef.current.kind,
    capacity: queueRef.current.capacity,
    size: queueRef.current.size(),
    isEmpty: queueRef.current.isEmpty(),
    isFull: queueRef.current.isFull(),
    items: dataArray,
    rawImpl: queueRef.current,
    enqueue,
    dequeue,
    peekFront,
    peekRear,
    clear,
    recreate,
    togglePriorityMode,
    isMin,
    history,
    swapEvents,
  };
}

function createQueue<T>(
  kind: QueueKind,
  capacity: number,
  isMin: boolean
): IQueue<T> {
  switch (kind) {
    case QueueKind.SimpleShift:
      return new SimpleShiftQueue<T>(capacity);
    case QueueKind.SimpleIndex:
      return new SimpleIndexQueue<T>(capacity);
    case QueueKind.Circular:
      return new CircularQueue<T>(capacity);
    case QueueKind.Priority:
      return new PriorityQueue<T>(capacity, isMin);
    default:
      return new SimpleShiftQueue<T>(capacity);
  }
}