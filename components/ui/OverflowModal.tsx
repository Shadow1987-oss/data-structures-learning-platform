'use client';
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from './dialog';
import { Button } from './button';

type Props = {
  open: boolean;
  message?: string;
  onClose: () => void;
  onIncreaseCapacity?: () => void;
  onDiscard?: () => void;
};

export default function OverflowModal({
  open,
  message,
  onClose,
  onIncreaseCapacity,
  onDiscard,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={(val) => { if (!val) onClose(); }}>
      {/* Aseguramos que el diálogo esté por encima con z-index alto */}
      <DialogContent className="w-full max-w-md z-[9999]">
        <DialogHeader>
          <DialogTitle>Desbordamiento (Overflow)</DialogTitle>
          <DialogDescription>
            {message ?? 'La pila está llena y no se puede añadir el elemento.'}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 flex justify-end gap-2">
          {onIncreaseCapacity && (
            <Button variant="secondary" onClick={onIncreaseCapacity}>
              Aumentar capacidad
            </Button>
          )}
          {onDiscard && (
            <Button variant="ghost" onClick={onDiscard}>
              Descartar
            </Button>
          )}
          <Button onClick={onClose}>Cerrar</Button>
        </div>

        <DialogClose asChild>
          <button aria-hidden className="sr-only" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}