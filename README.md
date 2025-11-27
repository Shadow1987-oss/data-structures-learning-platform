# 📚 Estructuras de Datos Interactivas

Una aplicación web interactiva y educativa para aprender estructuras de datos fundamentales con visualizaciones dinámicas y animaciones.

## 🌟 Características

### Estructuras Implementadas

1. **📚 Conceptos** - Fundamentos teóricos de estructuras de datos
2. **🎲 Arreglos** - Visualización 3D de arreglos
3. **📚 Pilas (Stacks)** - LIFO con manejo de overflow
4. **🎯 Colas (Queues)** - FIFO con múltiples implementaciones
5. **🔗 Listas Enlazadas** - Simple, doble, circular y circular doble
6. **🌳 Árboles Binarios** - BST, AVL y árboles completos

### Características Principales

- ✨ **Animaciones Suaves** - Transiciones visuales con Framer Motion
- 🎯 **Iteradores Funcionales** - Implementación completa de iteradores para todas las estructuras
- 📊 **Visualización en Tiempo Real** - Ver cómo cambian las estructuras de datos
- 📝 **Registro de Operaciones** - Historial completo de acciones
- 🎓 **Información Educativa** - Complejidad temporal y casos de uso
- 🔄 **Cambio Dinámico** - Alternar entre diferentes tipos de estructuras

## 🚀 Tecnologías

- **Next.js 15** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utility-first
- **Framer Motion** - Animaciones fluidas
- **Lucide React** - Iconos modernos
- **Three.js** - Visualizaciones 3D (arreglos)

## 📦 Instalación

```bash
# Clonar el repositorio
git clone [url-del-repositorio]

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 🎮 Uso

### Pilas (Stacks)

- **Push**: Agregar elementos
- **Pop**: Remover elementos
- **Peek**: Ver el elemento superior
- **Manejo de Overflow**: Detecta cuando la pila está llena

### Colas (Queues)

- Tres implementaciones:
  - Simple con `shift()`
  - Con índices front/rear
  - Cola circular
- **Cola de Prioridad**: Elementos ordenados por prioridad

### Listas Enlazadas

- **4 Tipos**:
  - Simple
  - Doblemente enlazada
  - Circular simple
  - Circular doble
- **Operaciones**:
  - Insertar (inicio, final, índice)
  - Eliminar (inicio, final)
  - Buscar elementos
  - Iterador bidireccional (en listas dobles)

### Árboles Binarios

- **3 Tipos**:
  - BST (Binary Search Tree)
  - AVL (Auto-balanceado con rotaciones)
  - Árbol Completo
- **4 Recorridos**:
  - Pre-orden (Raíz-Izq-Der)
  - In-orden (Izq-Raíz-Der)
  - Post-orden (Izq-Der-Raíz)
  - Por niveles (BFS)

## 📂 Estructura del Proyecto

```
proyecto/
├── app/                        # Páginas Next.js
│   ├── page.tsx               # Página principal
│   ├── 3d/                    # Arreglos 3D
│   └── concepts/              # Demos de estructuras
│       ├── stackdemo/         # Demo de pilas
│       ├── queuedemo/         # Demo de colas
│       ├── listdemo/          # Demo de listas
│       └── treedemo/          # Demo de árboles
├── components/
│   ├── layout/                # Header y Footer
│   └── ui/                    # Componentes UI
│       ├── StackPanel.tsx
│       ├── QueuePanel.tsx
│       ├── ListPanel.tsx
│       ├── TreePanel.tsx
│       └── ...Visual.tsx      # Componentes de visualización
├── lib/                       # Modelos y lógica
│   ├── stackModel.ts
│   ├── queueModel.ts
│   ├── listModel.ts
│   ├── listIterator.ts
│   ├── treeModel.ts
│   └── treeIterator.ts
└── styles/
    └── globals.css
```

## 🎓 Conceptos Educativos

### Complejidad Temporal

Cada estructura incluye información sobre:
- Mejor caso
- Caso promedio
- Peor caso

### Casos de Uso

Explicación práctica de:
- Cuándo usar cada estructura
- Ventajas y desventajas
- Aplicaciones del mundo real

## 🔧 Características Técnicas

### Modelos de Datos

Todos los modelos implementan:
- Sistema de eventos (pub/sub)
- Validación de operaciones
- Manejo de errores
- Estado inmutable

### Iteradores

Implementación completa siguiendo el patrón Iterator:
- `first()` - Ir al primer elemento
- `next()` - Avanzar
- `prev()` - Retroceder (cuando aplica)
- `hasNext()` / `hasPrev()` - Verificación
- `reset()` - Reiniciar

## 🎨 Diseño

- **Responsive**: Funciona en móviles, tablets y desktop
- **Modo Oscuro**: Listo para implementar
- **Accesible**: Diseño pensando en accesibilidad
- **Animaciones**: Feedback visual claro

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📧 Contacto

Para preguntas o sugerencias, por favor abre un issue en el repositorio.

---

Desarrollado con ❤️ para aprender estructuras de datos de manera visual e interactiva.
