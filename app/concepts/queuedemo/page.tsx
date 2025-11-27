"use client";
import React, { useState } from "react";
import { QueuePanel } from "components/ui/QueuePanel";
import Header from "../../../components/layout/header";
import Footer from "../../../components/layout/footer";
import { Card } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { CodeExampleModal } from "../../../components/ui/CodeExampleModal";
import { queueCodeExamples } from "../../../lib/codeExamples";
import { ListOrdered, Code2 } from "lucide-react";

export default function QueueDemoPage() {
  const [showCodeModal, setShowCodeModal] = useState(false);
  
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 mt-20">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Hero Section */}
          <div className="text-center space-y-3 py-6">
            <div className="flex items-center justify-center gap-3">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg">
                <ListOrdered className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400">
              Cola (Queue)
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Estructura de datos FIFO (First In, First Out) - El primero en entrar es el primero en salir
            </p>
          </div>

          {/* Info Card */}
          <Card className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-blue-100 dark:border-blue-800 shadow-lg">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold mb-3 text-blue-800 dark:text-blue-400">💡 ¿Qué es una Cola?</h2>
                <p className="text-gray-700 dark:text-gray-300">
                  Una cola es como una <strong className="text-blue-600 dark:text-blue-400">fila de personas</strong>: el primero en llegar es el primero en ser atendido.
                  Principio <strong className="text-blue-600 dark:text-blue-400">FIFO</strong> (First In, First Out). Experimenta con <strong>4 implementaciones diferentes</strong>:
                  Simple Shift (O(n) - educativa), Simple Índices (O(1) amortizado), Circular (O(1) óptima), y Prioridad (O(log n) - ordenada por prioridad).
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCodeModal(true)}
                className="ml-4 flex items-center gap-2 border-blue-300 text-blue-700 hover:bg-blue-50"
              >
                <Code2 className="h-4 w-4" />
                Ver Código
              </Button>
            </div>
          </Card>

          {/* Main Demo */}
          <QueuePanel />
        </div>
      </main>
      <Footer />

      {/* Code Example Modal */}
      <CodeExampleModal
        open={showCodeModal}
        onClose={() => setShowCodeModal(false)}
        title="Implementación de Cola (Queue)"
        description="Código de ejemplo en diferentes lenguajes de programación"
        examples={queueCodeExamples}
      />
    </div>
  );
}