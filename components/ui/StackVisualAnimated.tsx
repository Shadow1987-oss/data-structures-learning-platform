'use client';
import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Stack from '../../lib/stackModel';
import { AnimationControls, AnimationSpeed, getAnimationDuration } from './AnimationControls';

type Props = {
  stack: Stack<string>;
  width?: number | string;
  height?: number;
  maxVisible?: number;
};

interface AnimationStep {
  type: 'push' | 'pop' | 'idle';
  value?: string;
  highlightIndex?: number;
}

export default function StackVisualAnimated({ stack, width = '100%', height = 420, maxVisible = 12 }: Props) {
  const [data, setData] = useState<string[]>(stack.getData());
  const [capacity, setCapacity] = useState<number>(stack.getCapacity());
  const [pulseOverflow, setPulseOverflow] = useState(false);
  
  // Animation states
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<AnimationSpeed>('normal');
  const [currentStep, setCurrentStep] = useState(0);
  const [animationSteps, setAnimationSteps] = useState<AnimationStep[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
  const animationTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const u1 = stack.on('pushed', (payload: any) => {
      setData(stack.getData());
      const newIndex = stack.size() - 1;
      
      // Add animation step
      setAnimationSteps(prev => [...prev, { 
        type: 'push', 
        value: payload.value,
        highlightIndex: newIndex 
      }]);
      
      // Highlight the new element
      setHighlightedIndex(newIndex);
      setTimeout(() => setHighlightedIndex(null), 800);
    });

    const u2 = stack.on('popped', (payload: any) => {
      const previousSize = data.length;
      setData(stack.getData());
      
      // Add animation step
      setAnimationSteps(prev => [...prev, { 
        type: 'pop', 
        value: payload.value,
        highlightIndex: previousSize - 1
      }]);
      
      // Highlight before removal
      setHighlightedIndex(previousSize - 1);
      setTimeout(() => setHighlightedIndex(null), 800);
    });

    const u3 = stack.on('capacityChanged', (p: any) => {
      setCapacity(p.capacity ?? stack.getCapacity());
      setData(stack.getData());
    });

    const u4 = stack.on('capacityExceeded', () => {
      setPulseOverflow(true);
      setTimeout(() => setPulseOverflow(false), 900);
      setData(stack.getData());
    });

    const u5 = stack.on('overflow', () => {
      setPulseOverflow(true);
      setTimeout(() => setPulseOverflow(false), 900);
    });

    return () => { u1(); u2(); u3(); u4(); u5(); };
  }, [stack, data.length]);

  // Animation playback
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

  const cap = Math.max(capacity, 1);
  const slotH = Math.max(28, Math.floor((height - 24) / cap));
  const containerH = slotH * cap + 24;
  const baseY = 12;

  const items = [...data];
  const topIndex = items.length - 1;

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

      {/* Stack Visualization */}
      <div
        className={`relative rounded-lg border-2 ${
          pulseOverflow ? 'border-red-400 animate-pulse' : 'border-emerald-200'
        } bg-gradient-to-b from-white to-emerald-50/30 overflow-hidden`}
        style={{ width, height: containerH }}
      >
        <svg width="100%" height={containerH} xmlns="http://www.w3.org/2000/svg">
          {/* Grid lines for slots */}
          {Array.from({ length: cap }).map((_, i) => {
            const y = baseY + i * slotH;
            return (
              <g key={i}>
                <line
                  x1="0"
                  y1={y}
                  x2="100%"
                  y2={y}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x="8"
                  y={y + slotH / 2 + 4}
                  fontSize="11"
                  fill="#9ca3af"
                  fontFamily="monospace"
                >
                  {cap - i - 1}
                </text>
              </g>
            );
          })}

          {/* Top indicator arrow */}
          {items.length > 0 && (
            <motion.g
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <text
                x="8"
                y={baseY + (cap - topIndex - 1) * slotH + slotH / 2 - 8}
                fontSize="11"
                fill="#059669"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                ← TOP
              </text>
            </motion.g>
          )}

          <AnimatePresence>
            {items.map((val, i) => {
              const slotIndex = cap - i - 1;
              const y = baseY + slotIndex * slotH;
              const isHighlighted = highlightedIndex === i;

              return (
                <motion.g
                  key={`${val}-${i}`}
                  initial={{ opacity: 0, y: y - 30, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: isHighlighted ? 1.05 : 1,
                  }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 25,
                  }}
                >
                  <rect
                    x="50"
                    y={y + 4}
                    width="calc(100% - 100)"
                    height={slotH - 8}
                    rx="6"
                    fill={isHighlighted ? '#10b981' : '#059669'}
                    stroke={isHighlighted ? '#047857' : '#047857'}
                    strokeWidth={isHighlighted ? '3' : '2'}
                    className="transition-all duration-300"
                  />
                  <text
                    x="50%"
                    y={y + slotH / 2 + 5}
                    fontSize="14"
                    fontWeight="600"
                    fill="white"
                    textAnchor="middle"
                    fontFamily="monospace"
                  >
                    {val}
                  </text>
                </motion.g>
              );
            })}
          </AnimatePresence>

          {/* Empty state */}
          {items.length === 0 && (
            <text
              x="50%"
              y="50%"
              fontSize="14"
              fill="#9ca3af"
              textAnchor="middle"
              fontFamily="sans-serif"
            >
              Pila vacía
            </text>
          )}
        </svg>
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
            {animationSteps[currentStep - 1].type === 'push'
              ? `Push "${animationSteps[currentStep - 1].value}" - El elemento se agrega al tope de la pila`
              : `Pop "${animationSteps[currentStep - 1].value}" - Se elimina el elemento del tope`}
          </p>
        </motion.div>
      )}
    </div>
  );
}
