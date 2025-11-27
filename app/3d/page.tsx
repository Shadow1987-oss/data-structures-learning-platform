"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { useState } from "react";

// Pilar estilizado con interactividad
function Pilar({ position, color, onClick }) {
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

// Triángulo 3D alineado y pegado al techo
function Triangulo3D({ position }) {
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

// Información de cada estructura
const infoEstructuras = [
  {
    titulo: "ARREGLOS",
    descripcion: "Un arreglo es una estructura de datos que almacena elementos del mismo tipo en posiciones contiguas de memoria. Permite acceso directo a cualquier elemento mediante su índice.",
    uso: "Se usan para almacenar colecciones de datos, como listas de números, nombres, etc. Son útiles cuando se requiere acceso rápido y directo a los elementos.",
    ventajas: "Acceso rápido por índice, fácil de implementar.",
    desventajas: "Tamaño fijo, costoso insertar/eliminar elementos.",
    estructura: "TipoDato nombre[tamaño];",
    ejemplo: `// Ejemplo en C++
#include <iostream>
using namespace std;
int main() {
    int arreglo[3] = {10, 20, 30};
    cout << arreglo[1]; // 20
    return 0;
}`,
  },
  {
    titulo: "PILAS (LIFO)",
    descripcion: "Una pila es una estructura de datos donde el último elemento en entrar es el primero en salir (Last In, First Out).",
    uso: "Se usan en algoritmos de deshacer acciones, recorrido de árboles, manejo de llamadas recursivas y evaluación de expresiones.",
    ventajas: "Fácil de implementar, útil para control de flujo.",
    desventajas: "Acceso solo al elemento superior.",
    estructura: "push(), pop(), top()",
    ejemplo: `// Ejemplo en C++
#include <iostream>
#include <stack>
using namespace std;
int main() {
    stack<int> pila;
    pila.push(1);
    pila.push(2);
    cout << pila.top(); // 2
    pila.pop();
    return 0;
}`,
  },
  {
    titulo: "COLAS (FIFO)",
    descripcion: "Una cola es una estructura de datos donde el primer elemento en entrar es el primero en salir (First In, First Out).",
    uso: "Se usan en procesamiento de tareas, impresión, manejo de procesos y algoritmos de recorrido.",
    ventajas: "Procesamiento ordenado, útil para sistemas en espera.",
    desventajas: "Acceso solo al frente y final.",
    estructura: "push(), pop(), front()",
    ejemplo: `// Ejemplo en C++
#include <iostream>
#include <queue>
using namespace std;
int main() {
    queue<int> cola;
    cola.push(1);
    cola.push(2);
    cout << cola.front(); // 1
    cola.pop();
    return 0;
}`,
  },
  {
    titulo: "LISTAS ENLAZADAS",
    descripcion: "Una lista enlazada es una colección de nodos donde cada nodo contiene un valor y una referencia al siguiente nodo.",
    uso: "Se usan para implementar otras estructuras, manejo dinámico de memoria, inserciones y eliminaciones eficientes.",
    ventajas: "Tamaño dinámico, fácil inserción/eliminación.",
    desventajas: "Acceso secuencial, mayor uso de memoria.",
    estructura: "struct Nodo { int valor; Nodo* siguiente; };",
    ejemplo: `// Ejemplo en C++
#include <iostream>
using namespace std;
struct Nodo {
    int valor;
    Nodo* siguiente;
};
int main() {
    Nodo n1, n2;
    n1.valor = 1;
    n2.valor = 2;
    n1.siguiente = &n2;
    cout << n1.siguiente->valor; // 2
    return 0;
}`,
  },
  {
    titulo: "ÁRBOLES",
    descripcion: "Un árbol es una estructura jerárquica formada por nodos conectados en niveles, donde cada nodo puede tener varios hijos.",
    uso: "Se usan para representar jerarquías, búsquedas rápidas, expresiones matemáticas y organización de datos.",
    ventajas: "Búsqueda eficiente, estructura flexible.",
    desventajas: "Implementación más compleja.",
    estructura: "struct Nodo { int valor; Nodo* izq; Nodo* der; };",
    ejemplo: `// Ejemplo en C++
#include <iostream>
using namespace std;
struct Nodo {
    int valor;
    Nodo* izq;
    Nodo* der;
};
int main() {
    Nodo raiz, hijoIzq, hijoDer;
    raiz.valor = 1;
    hijoIzq.valor = 2;
    hijoDer.valor = 3;
    raiz.izq = &hijoIzq;
    raiz.der = &hijoDer;
    cout << raiz.der->valor; // 3
    return 0;
}`,
  },
  {
    titulo: "RECURSIVIDAD",
    descripcion: "La recursividad es una técnica donde una función se llama a sí misma para resolver problemas dividiéndolos en subproblemas más pequeños.",
    uso: "Se usa en algoritmos de búsqueda, ordenamiento, cálculo de factoriales, recorridos de estructuras como árboles.",
    ventajas: "Solución elegante para problemas complejos.",
    desventajas: "Puede consumir mucha memoria si no se controla.",
    estructura: "Función que se llama a sí misma.",
    ejemplo: `// Ejemplo en C++
#include <iostream>
using namespace std;
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
int main() {
    cout << factorial(5); // 120
    return 0;
}`,
  },
];

export default function TemploEstructuras() {
  const [seleccionado, setSeleccionado] = useState(null);

  const etiquetas = infoEstructuras.map((e) => e.titulo);
  // Colores anteriores
  const colores = [
    "#7C5AE0",
    "#E05A7C",
    "#FFD700",
    "#5AE07C",
    "#219EBC",
    "#b05ae0",
  ];

  const posiciones = [
    [-2.2, 0, 1.2],
    [0, 0, 1.2],
    [2.2, 0, 1.2],
    [-2.2, 0, -1.2],
    [0, 0, -1.2],
    [2.2, 0, -1.2],
  ];

  return (
    <div className="w-full h-[700px] bg-gradient-to-b from-gray-100 to-gray-300 flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Estructuras de Datos como Pilares
      </h2>
      <Canvas camera={{ position: [0, 4, 10], fov: 50 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 10, 7]} intensity={1.2} />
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
        {/* Pilares y etiquetas */}
        {posiciones.map((pos, idx) => (
          <group key={idx}>
            <Pilar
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
                  background: "rgba(255,255,255,0.7)",
                  borderRadius: "6px",
                  padding: "2px 8px",
                  pointerEvents: "none",
                }}
              >
                {etiquetas[idx]}
              </Html>
            )}
          </group>
        ))}
        <OrbitControls />
      </Canvas>
      {/* Tarjeta modal con animación */}
      <div
        className={`fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 transition-all duration-300 ${
          seleccionado !== null
            ? "bg-black bg-opacity-40 pointer-events-auto"
            : "bg-transparent pointer-events-none"
        }`}
        style={{
          opacity: seleccionado !== null ? 1 : 0,
        }}
        onClick={() => setSeleccionado(null)}
      >
        {seleccionado !== null && (
          <div
            className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full relative transform transition-all duration-300 animate-modal"
            style={{
              animation: seleccionado !== null
                ? "modalIn 0.3s"
                : "modalOut 0.3s",
            }}
            onClick={e => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
              onClick={() => setSeleccionado(null)}
            >
              ✕
            </button>
            <h3 className="text-xl font-bold mb-2">{infoEstructuras[seleccionado].titulo}</h3>
            <p className="mb-2"><b>¿Qué es?</b> {infoEstructuras[seleccionado].descripcion}</p>
            <p className="mb-2"><b>Uso:</b> {infoEstructuras[seleccionado].uso}</p>
            <p className="mb-2"><b>Ventajas:</b> {infoEstructuras[seleccionado].ventajas}</p>
            <p className="mb-2"><b>Desventajas:</b> {infoEstructuras[seleccionado].desventajas}</p>
            <p className="mb-2"><b>Estructura:</b> {infoEstructuras[seleccionado].estructura}</p>
            <pre className="bg-gray-100 rounded p-2 text-xs overflow-x-auto">{infoEstructuras[seleccionado].ejemplo}</pre>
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
    </div>
  );
}