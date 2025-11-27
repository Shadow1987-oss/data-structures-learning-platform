// app/concepts/listdemo/page.tsx
"use client";
import React from "react";
import Header from "../../../components/layout/header";
import Footer from "../../../components/layout/footer";
import { ListPanel } from "../../../components/ui/ListPanel";
import { Card } from "../../../components/ui/card";
import { List } from "lucide-react";

export default function ListDemoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 mt-20">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Hero Section */}
          <div className="text-center space-y-3 py-6">
            <div className="flex items-center justify-center gap-3">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg">
                <List className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400">
              Listas Enlazadas
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
              Estructura de datos lineal con nodos conectados por punteros
            </p>
          </div>

          {/* Description */}
          <Card className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-purple-100 dark:border-purple-800 shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-purple-800 dark:text-purple-400">💡 ¿Qué es una Lista Enlazada?</h2>
            <p className="text-gray-700 dark:text-gray-300">
              Una <strong className="text-purple-600 dark:text-purple-400">lista enlazada</strong> es una estructura donde cada nodo contiene un valor y referencias (punteros) a otros nodos.
              Explora <strong>3 tipos</strong>: <strong>Simple (→)</strong> con un puntero next, <strong>Doble (⇄)</strong> con prev y next, y <strong>Circular (↺)</strong> donde el último apunta al primero.
              Inserción/eliminación al inicio es <code className="px-2 py-1 bg-purple-50 dark:bg-purple-900 rounded">O(1)</code>, pero el acceso por índice es <code className="px-2 py-1 bg-purple-50 dark:bg-purple-900 rounded">O(n)</code>.
            </p>
          </Card>

          {/* Demo Panel */}
          <ListPanel />
        </div>
      </main>
      <Footer />
    </div>
  );
}
