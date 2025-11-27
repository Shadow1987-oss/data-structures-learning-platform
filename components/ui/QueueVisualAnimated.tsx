'use client';
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QueueItem, QueueKind } from 'lib/queueModel';
import { AnimationControls, AnimationSpeed, getAnimationDuration } from './AnimationControls';

interface AnimationStep {
  type: 'enqueue' | 'dequeue' | 'idle';
  value?: string;
  highlightIndex?: number;
  description?: string;
}

interface Props {
  items: QueueItem<string>[];
  kind: QueueKind;
  onAnimationStepAdded?: (step: AnimationStep) => void;
}

export function QueueVisualAnimated({ items, kind, onAnimationStepAdded }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<AnimationSpeed>('normal');
  const [currentStep, setCurrentStep] = useState(0);
  const [animationSteps, setAnimationSteps] = useState<AnimationStep[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
  const animationTimerRef = useRef<NodeJS.Timeout | null>(null);
  const prevItemsLength = useRef(items.length);

  // Detect changes in queue and create animation steps
  useEffect(() => {
    const currentLength = items.length;
    const prevLength = prevItemsLength.current;

    if (currentLength > prevLength) {
      // Enqueue operation
      const newItem = items[currentLength - 1];
      const step: AnimationStep = {
        type: 'enqueue',
        value: newItem.value,
        highlightIndex: currentLength - 1,
        description: `Enqueue "${newItem.value}" - Se agrega al final (rear) de la cola`,
      };
      setAnimationSteps(prev => [...prev, step]);
      setHighlightedIndex(currentLength - 1);
      setTimeout(() => setHighlightedIndex(null), 800);
    } else if (currentLength < prevLength) {
      // Dequeue operation
      const step: AnimationStep = {
        type: 'dequeue',
        highlightIndex: 0,
        description: `Dequeue - Se elimina el elemento del frente (front) de la cola`,
      };
      setAnimationSteps(prev => [...prev, step]);
      setHighlightedIndex(0);
      setTimeout(() => setHighlightedIndex(null), 800);
    }

    prevItemsLength.current = currentLength;
  }, [items]);

  const playNextStep = useCallback(() => {
    if (currentStep < animationSteps.length) {
      const step = animationSteps[currentStep];
      if (step.highlightIndex !== undefined) {
        setHighlightedIndex(step.highlightIndex);
      }
      setCurrentStep(prev => prev + 1);
    } else {
      setIsPlaying(false);
      if (animationTimerRef.current) {
        clearTimeout(animationTimerRef.current);
      }
    }
  }, [currentStep, animationSteps]);

  useEffect(() => {
    if (isPlaying) {
      const duration = getAnimationDuration(speed);
      animationTimerRef.current = setTimeout(() => {
        playNextStep();
      }, duration);
    }

    return () => {
      if (animationTimerRef.current) {
        clearTimeout(animationTimerRef.current);
      }
    };
  }, [isPlaying, playNextStep, speed]);

  const handlePlay = () => {
    if (currentStep >= animationSteps.length) {
      setCurrentStep(0);
    }
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
    if (animationTimerRef.current) {
      clearTimeout(animationTimerRef.current);
    }
  };

  const handleStep = () => {
    if (!isPlaying) {
      playNextStep();
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setHighlightedIndex(null);
    if (animationTimerRef.current) {
      clearTimeout(animationTimerRef.current);
    }
  };

  return (
    <div className="space-y-4">
      {/* Animation Controls */}
      {animationSteps.length > 0 && (
        <AnimationControls
          isPlaying={isPlaying}
          onPlay={handlePlay}
          onPause={handlePause}
          onStep={handleStep}
          onReset={handleReset}
          speed={speed}
          onSpeedChange={setSpeed}
          currentStep={currentStep}
          totalSteps={animationSteps.length}
        />
      )}

      {/* Queue Visualization */}
      <div className="relative">
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center text-[10px] text-gray-600 mt-8">
            <span className="font-semibold">Front</span>
            <span>↓</span>
          </div>
          <div className="flex gap-3 px-3 py-4 rounded border-2 border-blue-200 bg-blue-50/30 flex-wrap min-h-[70px]">
            <AnimatePresence initial={false}>
              {items.map((it, idx) => {
                const isHighlighted = highlightedIndex !== null && idx === highlightedIndex;
                return (
                  <motion.div
                    key={`${it.value}-${idx}`}
                    layout
                    initial={{ scale: 0.6, opacity: 0, y: -20 }}
                    animate={{
                      scale: isHighlighted ? 1.1 : 1,
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{ scale: 0.6, opacity: 0, y: -20 }}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 25,
                    }}
                    className={`min-w-[50px] px-3 py-2 rounded-lg text-center relative text-sm font-medium shadow-md transition-all ${
                      isHighlighted
                        ? 'bg-yellow-400 ring-4 ring-yellow-300 text-yellow-900'
                        : 'bg-blue-500 text-white'
                    }`}
                  >
                    <span>{it.value}</span>
                    {idx === items.length - 1 && (
                      <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-gray-600 font-semibold">
                        Rear
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {items.length === 0 && (
              <div className="text-gray-400 text-sm italic py-2">Cola vacía</div>
            )}
          </div>
        </div>

        <p className="mt-6 text-xs text-gray-600">
          {kind === QueueKind.SimpleShift &&
            '⚠️ Simple Shift: usa shift() ⇒ dequeue O(n). Ineficiente pero didáctica.'}
          {kind === QueueKind.SimpleIndex &&
            '📊 Índices front/rear ⇒ operaciones O(1) amortizado. Compactación ocasional.'}
          {kind === QueueKind.Circular &&
            '⭐ Circular: aritmética modular ⇒ todas las operaciones O(1). Implementación óptima.'}
          {kind === QueueKind.Priority &&
            '🏆 Prioridad: Binary Heap ⇒ enqueue/dequeue O(log n). Mantiene elementos ordenados.'}
        </p>
      </div>

      {/* Step description */}
      {currentStep > 0 && currentStep <= animationSteps.length && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-blue-50 border border-blue-200 rounded-lg"
        >
          <p className="text-sm text-blue-900">
            <strong>Paso {currentStep}:</strong>{' '}
            {animationSteps[currentStep - 1].description}
          </p>
        </motion.div>
      )}
    </div>
  );
}
