import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui/card';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Link from 'next/link';
import {
  Book,
  Construction,
  Database,
  Layers,
  ListOrdered,
  List,
  GitBranch,
  Zap,
  Target,
  Code2,
} from 'lucide-react';


const concepts = [
  {
    id: 1,
    name: 'Conceptos',
    description: 'Fundamentos esenciales de las estructuras de datos.',
    icon: <Book className="h-10 w-10 text-purple-600" />,
    href: '/concepts',
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    id: 2,
    name: 'Arreglos',
    description: 'Memoria contigua con acceso O(1) por índice. La base de muchas estructuras.',
    icon: <Database className="h-10 w-10 text-purple-600" />,
    href: '/concepts/arraydemo',
    gradient: 'from-purple-500 to-pink-600',
  },
  {
  id: 3,
  name: 'Pilas',
  description: 'Simulación interactiva de pilas (LIFO) con animaciones y manejo de overflow.',
  icon: <Layers className="h-10 w-10 text-emerald-600" />,
  href: '/concepts/stackdemo',
  gradient: 'from-emerald-500 to-teal-600',
},
{
  id: 4,
  name: 'Colas',
  description: 'Simulación interactiva de colas (FIFO) con animaciones y manejo de underflow.',
  icon: <ListOrdered className="h-10 w-10 text-blue-600" />,
  href: '/concepts/queuedemo',
  gradient: 'from-blue-500 to-indigo-600',
},
{
  id: 5,
  name: 'Listas Enlazadas',
  description: 'Explora listas simples, dobles y circulares con iteradores interactivos.',
  icon: <List className="h-10 w-10 text-purple-600" />,
  href: '/concepts/listdemo',
  gradient: 'from-purple-500 to-pink-600',
},
{
  id: 6,
  name: 'Árboles Binarios',
  description: 'Árboles BST, AVL y completos con recorridos pre/in/post-orden y por niveles.',
  icon: <GitBranch className="h-10 w-10 text-green-600" />,
  href: '/concepts/treedemo',
  gradient: 'from-green-500 to-teal-600',
}
];

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Interactivo",
    description: "Aprende practicando con visualizaciones en tiempo real"
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Educativo",
    description: "Análisis de complejidad y mejores prácticas incluidas"
  },
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Moderno",
    description: "Construido con Next.js, TypeScript y Tailwind CSS"
  }
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900">
      <Header />
      <main className="flex-1 mt-20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-16 text-center">
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="inline-block">
              <div className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                <Zap className="w-4 h-4" />
                Aprende Estructuras de Datos Visualmente
              </div>
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600">
              Domina las Estructuras de Datos
            </h1>
            <p className="mx-auto max-w-[700px] text-gray-600 text-lg md:text-xl leading-relaxed">
              Una plataforma interactiva para aprender y visualizar los conceptos fundamentales de
              programación con animaciones, análisis de complejidad y ejemplos prácticos.
            </p>
            
            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 max-w-3xl mx-auto">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-purple-100 shadow-sm">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 text-white">
                    {feature.icon}
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-800">{feature.title}</h3>
                    <p className="text-xs text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cards Section */}
        <section className="container mx-auto px-4 pb-24">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
            Explora las Estructuras
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 justify-center mx-auto max-w-6xl">
            {concepts.map((concept) => (
              <Link
                key={concept.id}
                href={concept.href}
                className="h-full group"
                {...(concept.name === 'Arreglos' ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Card className="flex h-full flex-col justify-between border-2 border-gray-100 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-purple-200 group-hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <div className={`p-4 rounded-2xl bg-gradient-to-br ${concept.gradient} shadow-lg transition-transform group-hover:scale-110`}>
                        {React.cloneElement(concept.icon as React.ReactElement, {
                          className: "h-10 w-10 text-white"
                        })}
                      </div>
                    </div>
                    <CardTitle className="text-xl font-bold text-center">
                      {concept.name}
                    </CardTitle>
                    {concept.description && (
                      <CardDescription className="mt-2 text-gray-600 text-center">
                        {concept.description}
                      </CardDescription>
                    )}
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}