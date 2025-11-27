import React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Github, Mail, Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 text-white border-t border-purple-700">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ChevronLeft className="h-6 w-6 text-purple-400" />
              <span className="text-xl font-bold">DataStructX</span>
              <ChevronRight className="h-6 w-6 text-purple-400" />
            </div>
            <p className="text-sm text-purple-200">
              Plataforma interactiva para aprender estructuras de datos de forma visual y práctica.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-semibold text-purple-300">Navegación</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-purple-200 hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/concepts" className="text-purple-200 hover:text-white transition-colors">
                  Conceptos
                </Link>
              </li>
              <li>
                <Link href="/3d" className="text-purple-200 hover:text-white transition-colors" target="_blank">
                  Visualización 3D
                </Link>
              </li>
            </ul>
          </div>

          {/* Structures */}
          <div className="space-y-3">
            <h3 className="font-semibold text-purple-300">Estructuras</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/concepts/stackdemo" className="text-purple-200 hover:text-white transition-colors">
                  Pilas (Stack)
                </Link>
              </li>
              <li>
                <Link href="/concepts/queuedemo" className="text-purple-200 hover:text-white transition-colors">
                  Colas (Queue)
                </Link>
              </li>
              <li>
                <Link href="/concepts/listdemo" className="text-purple-200 hover:text-white transition-colors">
                  Listas Enlazadas
                </Link>
              </li>
              <li>
                <Link href="/concepts/treedemo" className="text-purple-200 hover:text-white transition-colors">
                  Árboles Binarios
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div className="space-y-3">
            <h3 className="font-semibold text-purple-300">Proyecto</h3>
            <div className="space-y-2 text-sm text-purple-200">
              <p className="flex items-center gap-2">
                <Code2 className="w-4 h-4" />
                Next.js + TypeScript
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Proyecto Educativo
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-purple-700 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-purple-300">
            © 2025 DataStructX. Todos los derechos reservados.
          </div>
          <div className="text-sm text-purple-300">
            Hecho con 💜 para aprender estructuras de datos
          </div>
        </div>
      </div>
    </footer>
  );
}