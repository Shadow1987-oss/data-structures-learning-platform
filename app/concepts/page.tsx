"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import { useState } from "react";
import Header from "../../components/layout/header";
import Footer from "../../components/layout/footer";

// Pilar estilizado para conceptos
function PilarConcepto({ position, color, onClick }) {
  return (
    <group position={position} onClick={onClick}>
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, 2, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, -1.1, 0]}>
        <boxGeometry args={[0.5, 0.2, 0.5]} />
        <meshStandardMaterial color="#bbb" />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <boxGeometry args={[0.5, 0.2, 0.5]} />
        <meshStandardMaterial color="#bbb" />
      </mesh>
    </group>
  );
}

// Colores para cada concepto
const colores = [
  "#7C5AE0", // Estructura de datos
  "#E05A7C", // Algoritmo
  "#FFD700", // Complejidad
  "#5AE07C", // TDA
  "#219EBC", // Lineal/No lineal
  "#b05ae0", // Iteradores
];

// Datos de los conceptos
const conceptos = [
  {
    titulo: "¿Qué es una Estructura de Datos?",
    descripcion: (
      <>
        <p>
          Una estructura de datos es una forma particular de organizar, procesar, recuperar y almacenar datos en una computadora para que puedan ser utilizados de manera eficiente.
        </p>
        <p>
          Piensa en ellas como diferentes tipos de contenedores. Algunos son buenos para apilar cosas (como una Pila), otros para hacer filas (como una Cola), y otros para organizar información de forma jerárquica (como un Árbol). La elección de la estructura de datos correcta puede tener un impacto enorme en el rendimiento de un programa.
        </p>
      </>
    ),
  },
  {
    titulo: "¿Qué es un Algoritmo?",
    descripcion: (
      <p>
        Un algoritmo es un conjunto de instrucciones o reglas bien definidas, ordenadas y finitas que permite, típicamente, solucionar un problema, realizar un cómputo, procesar datos y llevar a cabo otras tareas o actividades. Los algoritmos trabajan junto a las estructuras de datos; por ejemplo, un algoritmo de búsqueda necesita una estructura de datos donde buscar.
      </p>
    ),
  },
  {
    titulo: "Complejidad Algorítmica (Notación Big O)",
    descripcion: (
      <>
        <p>
          La Notación Big O (O Grande) es la forma estándar de medir la eficiencia de un algoritmo. No mide el tiempo en segundos, sino cómo crece el número de operaciones a medida que aumenta el tamaño de los datos de entrada.
        </p>
        <p>
          Nos ayuda a responder preguntas como: "Si duplico la cantidad de datos, ¿el algoritmo tardará el doble de tiempo, cuatro veces más, o casi lo mismo?". Entender la complejidad es crucial para elegir la estructura de datos y el algoritmo correctos para un problema.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li><b>O(1):</b> Constante. El tiempo no cambia con el tamaño de la entrada.</li>
          <li><b>O(log n):</b> Logarítmica. Muy eficiente, el tiempo aumenta muy lentamente.</li>
          <li><b>O(n):</b> Lineal. El tiempo crece proporcionalmente a la entrada.</li>
          <li><b>O(n²):</b> Cuadrática. El tiempo crece exponencialmente, se vuelve lento rápidamente.</li>
        </ul>
      </>
    ),
  },
  {
    titulo: "Tipos de Datos Abstractos (TDA)",
    descripcion: (
      <>
        <p>
          Un Tipo de Dato Abstracto (TDA) es un modelo matemático o conceptual para un tipo de datos. Define un conjunto de valores y un conjunto de operaciones sobre esos valores, pero no especifica cómo se implementan esas operaciones.
        </p>
        <p>
          Por ejemplo, una "Lista" es un TDA. Sabemos que podemos añadir elementos, eliminarlos, o buscar un elemento. Una estructura de datos como un "Arreglo" o una "Lista Enlazada" son implementaciones concretas de ese TDA. El TDA es el "qué", y la estructura de datos es el "cómo".
        </p>
      </>
    ),
  },
  {
    titulo: "Estructuras Lineales vs. No Lineales",
    descripcion: (
      <>
        <p>Las estructuras de datos se pueden clasificar en dos grandes grupos:</p>
        <h3 className="text-lg font-semibold">Estructuras Lineales</h3>
        <p>Los elementos están organizados de forma secuencial, uno después del otro. Cada elemento está conectado a su anterior y a su siguiente. Ejemplos: <b>arreglos, pilas, colas, y listas enlazadas</b>.</p>
        <h3 className="text-lg font-semibold">Estructuras No Lineales</h3>
        <p>Los elementos no están en secuencia. Un elemento puede estar conectado a varios otros, formando una estructura jerárquica o de red. Ejemplos: <b>árboles y grafos</b>.</p>
      </>
    ),
  },
  {
    titulo: "Iteradores: La Clave para Recorrer Datos",
    descripcion: (
      <>
        <p>
          Un iterador permite recorrer los elementos de una colección (como un arreglo o lista) uno por uno, sin exponer su estructura interna.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li><b>Acceso Secuencial:</b> Recorre los elementos en orden.</li>
          <li><b>Abstracción:</b> Oculta cómo se almacenan los datos.</li>
          <li><b>Estado:</b> Mantiene la posición actual en la colección.</li>
        </ul>
        <h3 className="text-lg font-semibold">Ejemplo en C++</h3>
        <pre className="bg-gray-100 rounded p-2 text-xs overflow-x-auto">{`
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v = {10, 20, 30};
    for (auto it = v.begin(); it != v.end(); ++it) {
        std::cout << *it << std::endl;
    }
    return 0;
}
        `.trim()}</pre>
      </>
    ),
  },
];

// Posiciones para distribuir los pilares igual que en la página de estructuras
const posiciones = [
  [-2.2, 0, 1.2],
  [0, 0, 1.2],
  [2.2, 0, 1.2],
  [-2.2, 0, -1.2],
  [0, 0, -1.2],
  [2.2, 0, -1.2],
];

function Triangulo3D({ position }) {
  const THREE = require("three");
  const shape = new THREE.Shape();
  shape.moveTo(-3.5, 0);
  shape.lineTo(0, 2);
  shape.lineTo(3.5, 0);
  shape.lineTo(-3.5, 0);

  const extrudeSettings = {
    steps: 1,
    depth: 4,
    bevelEnabled: false,
  };

  const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);

  return (
    <mesh position={[position[0], position[1], position[2] - 2]}>
      <primitive object={geometry} />
      <meshStandardMaterial color="#bbb" />
    </mesh>
  );
}

export default function ConceptsPage() {
  const [seleccionado, setSeleccionado] = useState(null);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900">
      <Header />
      <main className="flex-1 mt-20">
        {/* Hero */}
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
            Conceptos Fundamentales
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
            Haz clic en cada pilar para descubrir los conceptos esenciales de las estructuras de datos
          </p>
        </div>

        {/* 3D Scene */}
        <div className="w-full h-[600px] bg-gradient-to-b from-indigo-100 to-purple-100 rounded-2xl mx-auto max-w-7xl shadow-2xl border-4 border-white/50">
          <Canvas camera={{ position: [0, 4, 10], fov: 50 }}>
            <ambientLight intensity={0.9} />
            <directionalLight position={[5, 10, 7]} intensity={1.2} />
            {/* Pilares y etiquetas */}
            {posiciones.map((pos, idx) => (
              <group key={idx}>
                <PilarConcepto
                  position={pos}
                  color={colores[idx]}
                  onClick={() => setSeleccionado(idx)}
                />
                {/* Mostrar nombres solo si no hay tarjeta abierta */}
                {seleccionado === null && (
                  <Html
                    position={[pos[0], pos[1] + 1.5, pos[2]]}
                    center
                    style={{
                      color: "#222",
                      fontWeight: "bold",
                      fontSize: "1rem",
                      textShadow: "0 0 6px #fff",
                      textAlign: "center",
                      background: "rgba(255,255,255,0.9)",
                      borderRadius: "8px",
                      padding: "4px 12px",
                      pointerEvents: "none",
                      border: "2px solid rgba(124, 90, 224, 0.3)",
                    }}
                  >
                    {conceptos[idx].titulo}
                  </Html>
                )}
              </group>
            ))}
            {/* Suelo */}
            <mesh position={[0, -1.5, 0]} receiveShadow>
              <boxGeometry args={[8, 0.3, 5]} />
              <meshStandardMaterial color="#e0e0e0" />
            </mesh>
            {/* Base del templo */}
            <mesh position={[0, -1.3, 0]}>
              <boxGeometry args={[7, 0.2, 4]} />
              <meshStandardMaterial color="#bbb" />
            </mesh>
            {/* Techo plano */}
            <mesh position={[0, 1.5, 0]}>
              <boxGeometry args={[7, 0.3, 4]} />
              <meshStandardMaterial color="#bbb" />
            </mesh>
            {/* Triángulo 3D alineado y pegado al techo */}
            <Triangulo3D position={[0, 1.65, 0]} />
            <OrbitControls />
          </Canvas>
        </div>
      {/* Tarjeta modal con animación */}
      <div
        className={`fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 transition-all duration-300 ${
          seleccionado !== null
            ? "bg-black bg-opacity-50 pointer-events-auto backdrop-blur-sm"
            : "bg-transparent pointer-events-none"
        }`}
        style={{
          opacity: seleccionado !== null ? 1 : 0,
        }}
        onClick={() => setSeleccionado(null)}
      >
        {seleccionado !== null && (
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full mx-4 relative transform transition-all duration-300 animate-modal border-4 border-purple-200"
            style={{
              animation: seleccionado !== null
                ? "modalIn 0.3s"
                : "modalOut 0.3s",
            }}
            onClick={e => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 text-2xl w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              onClick={() => setSeleccionado(null)}
            >
              ✕
            </button>
            <div className="mb-4">
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                style={{ backgroundColor: colores[seleccionado] }}
              >
                <span className="text-white text-2xl font-bold">{seleccionado + 1}</span>
              </div>
              <h3 className="text-3xl font-bold text-gray-800">{conceptos[seleccionado].titulo}</h3>
            </div>
            <div className="space-y-3 text-gray-700 max-h-96 overflow-y-auto pr-2">
              {conceptos[seleccionado].descripcion}
            </div>
          </div>
        )}
      </div>
      {/* Animaciones CSS */}
      <style>{`
        @keyframes modalIn {
          0% { opacity: 0; transform: translateY(40px) scale(0.95);}
          100% { opacity: 1; transform: translateY(0) scale(1);}
        }
        @keyframes modalOut {
          0% { opacity: 1; transform: translateY(0) scale(1);}
          100% { opacity: 0; transform: translateY(40px) scale(0.95);}
        }
        .animate-modal {
          animation: modalIn 0.3s;
        }
      `}</style>
      </main>
      <Footer />
    </div>
  );
}