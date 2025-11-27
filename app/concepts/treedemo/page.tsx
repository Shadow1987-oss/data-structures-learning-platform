// app/concepts/treedemo/page.tsx
"use client";
import React from "react";
import Header from "../../../components/layout/header";
import Footer from "../../../components/layout/footer";
import { TreePanel } from "../../../components/ui/TreePanel";
import { Card } from "../../../components/ui/card";
import { GitBranch } from "lucide-react";

export default function TreeDemoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-green-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 mt-20">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Hero Section */}
          <div className="text-center space-y-3 py-6">
            <div className="flex items-center justify-center gap-3">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-green-500 to-teal-600 shadow-lg">
                <GitBranch className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-teal-600 dark:from-green-400 dark:to-teal-400">
              Árboles Binarios
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Estructura de datos jerárquica con búsquedas eficientes
            </p>
          </div>

          {/* Description */}
          <Card className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-green-100 dark:border-green-800 shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-green-800 dark:text-green-400">💡 ¿Qué es un Árbol Binario?</h2>
            <p className="text-gray-700 dark:text-gray-300">
              Un <strong className="text-green-600 dark:text-green-400">árbol binario</strong> es una estructura jerárquica donde cada nodo tiene máximo 2 hijos (izquierdo y derecho).
              Explora <strong>3 tipos</strong>: BST (búsqueda O(log n) promedio, puede degradarse a O(n)), AVL (auto-balanceado, garantiza O(log n) siempre), 
              y Árbol Completo (base de heaps). Los recorridos In-orden, Pre-orden, Post-orden y Por Niveles permiten procesar el árbol de diferentes formas.
            </p>
          </Card>

          {/* Demo Panel */}
          <TreePanel />
        </div>
      </main>
      <Footer />
    </div>
  );
}
