'use client';
import React, { useState } from 'react';
import Stack from '../../../lib/stackModel';
import StackPanel from '../../../components/ui/StackPanel';
import StackVisual from '../../../components/ui/StackVisual';
import StackVisualAnimated from '../../../components/ui/StackVisualAnimated';
import Header from '../../../components/layout/header';
import Footer from '../../../components/layout/footer';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { CodeExampleModal } from '../../../components/ui/CodeExampleModal';
import { stackCodeExamples } from '../../../lib/codeExamples';
import { Layers, Play, Eye, Code2 } from 'lucide-react';

const sharedStack = new Stack<string>(8);

export default function StackDemoPage() {
  const [showAnimated, setShowAnimated] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 mt-20">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Hero Section */}
          <div className="text-center space-y-3 py-6">
            <div className="flex items-center justify-center gap-3">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg">
                <Layers className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">
              Pila (Stack)
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Estructura de datos LIFO (Last In, First Out) - El último en entrar es el primero en salir
            </p>
          </div>

          {/* Info Card */}
          <Card className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-emerald-100 dark:border-emerald-800 shadow-lg">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold mb-3 text-emerald-800 dark:text-emerald-400">💡 ¿Qué es una Pila?</h2>
                <p className="text-gray-700 dark:text-gray-300">
                  Una pila es como una <strong className="text-emerald-600 dark:text-emerald-400">pila de platos</strong>: solo puedes agregar o quitar desde la parte superior.
                  Principio <strong className="text-emerald-600 dark:text-emerald-400">LIFO</strong> (Last In, First Out) - el último en entrar es el primero en salir.
                  Las operaciones <code className="px-2 py-1 bg-emerald-50 dark:bg-emerald-900 rounded">push()</code>, <code className="px-2 py-1 bg-emerald-50 dark:bg-emerald-900 rounded">pop()</code> y 
                  <code className="px-2 py-1 bg-emerald-50 dark:bg-emerald-900 rounded">peek()</code> son todas O(1).
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCodeModal(true)}
                className="ml-4 flex items-center gap-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50"
              >
                <Code2 className="h-4 w-4" />
                Ver Código
              </Button>
            </div>
          </Card>

          {/* Main Demo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <StackPanel stack={sharedStack} />
            </div>
            <div className="md:col-span-2">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-emerald-100 shadow-lg p-4">
                {/* Toggle between normal and animated view */}
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-emerald-800">Visualización</h3>
                  <div className="flex gap-2">
                    <Button
                      variant={!showAnimated ? "default" : "outline"}
                      size="sm"
                      onClick={() => setShowAnimated(false)}
                      className={!showAnimated ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Normal
                    </Button>
                    <Button
                      variant={showAnimated ? "default" : "outline"}
                      size="sm"
                      onClick={() => setShowAnimated(true)}
                      className={showAnimated ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                    >
                      <Play className="h-4 w-4 mr-1" />
                      Animada
                    </Button>
                  </div>
                </div>

                {showAnimated ? (
                  <StackVisualAnimated stack={sharedStack} height={420} />
                ) : (
                  <StackVisual stack={sharedStack} height={420} />
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Code Example Modal */}
      <CodeExampleModal
        open={showCodeModal}
        onClose={() => setShowCodeModal(false)}
        title="Implementación de Pila (Stack)"
        description="Código de ejemplo en diferentes lenguajes de programación"
        examples={stackCodeExamples}
      />
    </div>
  );
}