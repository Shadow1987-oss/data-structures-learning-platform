'use client';
import React from 'react';
import { Button } from './button';
import { Play, Pause, SkipForward, RotateCcw, Gauge } from 'lucide-react';

export type AnimationSpeed = 'slow' | 'normal' | 'fast';

interface AnimationControlsProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStep: () => void;
  onReset: () => void;
  speed: AnimationSpeed;
  onSpeedChange: (speed: AnimationSpeed) => void;
  disabled?: boolean;
  currentStep?: number;
  totalSteps?: number;
}

export function AnimationControls({
  isPlaying,
  onPlay,
  onPause,
  onStep,
  onReset,
  speed,
  onSpeedChange,
  disabled = false,
  currentStep,
  totalSteps,
}: AnimationControlsProps) {
  const speedLabels: Record<AnimationSpeed, string> = {
    slow: '0.5x',
    normal: '1x',
    fast: '2x',
  };

  const speedOrder: AnimationSpeed[] = ['slow', 'normal', 'fast'];
  const currentSpeedIndex = speedOrder.indexOf(speed);
  const nextSpeed = speedOrder[(currentSpeedIndex + 1) % speedOrder.length];

  return (
    <div className="flex items-center gap-2 p-3 bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg border border-slate-200 shadow-sm">
      <div className="flex items-center gap-1">
        {isPlaying ? (
          <Button
            onClick={onPause}
            disabled={disabled}
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            title="Pausar animación"
          >
            <Pause className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            onClick={onPlay}
            disabled={disabled}
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            title="Reproducir animación"
          >
            <Play className="h-4 w-4" />
          </Button>
        )}
        
        <Button
          onClick={onStep}
          disabled={disabled || isPlaying}
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0"
          title="Siguiente paso"
        >
          <SkipForward className="h-4 w-4" />
        </Button>
        
        <Button
          onClick={onReset}
          disabled={disabled}
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0"
          title="Reiniciar"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      <div className="h-6 w-px bg-slate-300" />

      <Button
        onClick={() => onSpeedChange(nextSpeed)}
        disabled={disabled}
        variant="outline"
        size="sm"
        className="h-8 px-3 gap-1.5"
        title="Cambiar velocidad"
      >
        <Gauge className="h-3.5 w-3.5" />
        <span className="text-xs font-medium">{speedLabels[speed]}</span>
      </Button>

      {currentStep !== undefined && totalSteps !== undefined && (
        <>
          <div className="h-6 w-px bg-slate-300" />
          <div className="text-xs text-slate-600 font-medium px-2">
            Paso {currentStep} / {totalSteps}
          </div>
        </>
      )}
    </div>
  );
}

export function getAnimationDuration(speed: AnimationSpeed): number {
  switch (speed) {
    case 'slow':
      return 1000; // 1 segundo
    case 'normal':
      return 500; // 0.5 segundos
    case 'fast':
      return 250; // 0.25 segundos
    default:
      return 500;
  }
}
