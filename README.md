# Kanban Pro DAW

## 1. Descripción del proyecto

Kanban Pro DAW es una aplicación web de gestión de tareas basada en la metodología Kanban.

El proyecto parte de una aplicación Kanban anterior desarrollada con HTML, CSS y JavaScript. El objetivo es mejorar la aplicación original mediante la incorporación de nuevas funcionalidades utilizando bibliotecas JavaScript externas.

La aplicación organiza las tareas en tres columnas:

- **Por hacer:** tareas pendientes.
- **En proceso:** tareas que se están realizando.
- **Completado:** tareas finalizadas.

## 2. Objetivos del proyecto

Los principales objetivos son:

- Mejorar la aplicación Kanban original.
- Integrar una biblioteca externa para implementar Drag & Drop.
- Permitir mover tareas entre las diferentes columnas.
- Incorporar un tutorial interactivo para ayudar al usuario.
- Mejorar la experiencia de usuario mediante notificaciones visuales.
- Mantener una interfaz sencilla, intuitiva y adaptable.

## 3. Tecnologías utilizadas

| Tecnología | Versión | Utilización |

| HTML5 | - | Estructura de la aplicación |
| CSS3 | - | Diseño y estilos visuales |
| JavaScript | - | Lógica y gestión de tareas |
| SortableJS | 1.15.6 | Funcionalidad Drag & Drop |
| Driver.js | 1.14.0 | Tutorial interactivo |

Las bibliotecas externas se utilizan para ampliar las funcionalidades de la aplicación original.

## 4. Funcionalidades principales

### 4.1. Gestión de tareas

La aplicación permite:

- Crear nuevas tareas.
- Añadir un título y una descripción.
- Seleccionar el estado inicial de una tarea.
- Cambiar el estado de las tareas.
- Eliminar tareas.
- Reordenar las tarjetas mediante los botones disponibles.
- Contraer y desplegar las columnas del tablero.

### 4.2. Contador de tareas

Se ha desarrollado un componente web personalizado llamado `task-badge`.

Este componente utiliza Web Components y Shadow DOM para mostrar el número total de tareas del tablero.

### 4.3. Notificaciones Toast

La aplicación incorpora notificaciones visuales para informar al usuario sobre diferentes acciones:

- Creación de tareas.
- Eliminación de tareas.
- Cambios de estado.

Las notificaciones desaparecen automáticamente después de unos segundos.

## 5. Integración de SortableJS (F1)

### 5.1. ¿Qué es SortableJS?

SortableJS es una biblioteca JavaScript que permite ordenar elementos de una lista mediante la técnica Drag & Drop.

Se ha seleccionado esta biblioteca porque facilita el movimiento de tarjetas entre diferentes columnas sin tener que desarrollar manualmente toda la funcionalidad de arrastrar y soltar.

Documentación oficial: https://sortablejs.github.io/Sortable/

### 5.2. Motivos de elección

Los principales motivos para elegir SortableJS son:

- Fácil integración en un proyecto JavaScript existente.
- Permite mover elementos entre diferentes listas.
- Ofrece animaciones durante el movimiento.
- Permite configurar qué elementos pueden arrastrarse.
- Se puede utilizar mediante CDN sin necesidad de configurar un sistema de construcción.

### 5.3. Incorporación en index.html

La biblioteca se incorpora mediante la siguiente etiqueta:

```html
<script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.6/Sortable.min.js"></script>
```

Esta etiqueta se coloca antes de `app.js`, para garantizar que SortableJS esté disponible cuando se ejecute el código de la aplicación.

### 5.4. Implementación en app.js

La funcionalidad Drag & Drop se implementa mediante la función `setDragAndDrop()`.

```javascript
function setDragAndDrop() {
    Object.values(containers).forEach(container => {
        new Sortable(container, {
            group: 'kanban',
            animation: 250,
            draggable: '.task-card',
            filter: 'button, select',
            preventOnFilter: false,

            onEnd: function(event) {
                const card = event.item;
                const id = card.dataset.taskId;

                const newStatus = event.to.id.replace('-list', '');

                const task = state.find(t => t.id === id);

                if (task) task.status = newStatus;

                const statusSelect =
                    card.querySelector('.task-status-select');

                if (statusSelect) {
                    statusSelect.value = newStatus;
                }

                card.classList.toggle(
                    'completed',
                    newStatus === 'done'
                );

                showStatusToast(newStatus);
            }
        });
    });
}
```

### 5.5. Explicación de las propiedades utilizadas

| Propiedad | Descripción |
|---|---|
| `group` | Permite mover tarjetas entre las diferentes columnas. |
| `animation` | Establece la duración de la animación en milisegundos. |
| `draggable` | Define los elementos que se pueden arrastrar. |
| `filter` | Evita iniciar el arrastre desde botones y selectores. |
| `preventOnFilter` | Permite mantener el comportamiento normal de los elementos filtrados. |
| `onEnd` | Ejecuta una función cuando termina el movimiento de una tarjeta. |

### 5.6. Sincronización con el estado de la aplicación

Cuando el usuario mueve una tarjeta, SortableJS ejecuta el evento `onEnd`.

Este evento permite:

1. Obtener la tarjeta movida mediante `event.item`.
2. Identificar la tarea mediante `data-task-id`.
3. Obtener la columna de destino mediante `event.to.id`.
4. Actualizar el estado de la tarea dentro del array `state`.
5. Actualizar el selector de estado.
6. Aplicar o eliminar la clase CSS `completed`.
7. Mostrar una notificación al usuario.

De esta manera, el movimiento visual de las tarjetas también actualiza los datos internos de la aplicación.

## 6. Integración de Driver.js (F2)

### 6.1. ¿Qué es Driver.js?

Driver.js es una biblioteca JavaScript que permite crear recorridos guiados e interactivos dentro de una aplicación web.

En este proyecto se utiliza para explicar al usuario cómo funciona Kanban Pro.

Documentación oficial: https://driverjs.com/

### 6.2. Incorporación en index.html

Driver.js se carga mediante CDN:

```html
<link rel="stylesheet"
href="https://cdn.jsdelivr.net/npm/driver.js@1.14.0/dist/driver.css">

<script src="https://cdn.jsdelivr.net/npm/driver.js@1.14.0/dist/driver.js.iife.js"></script>
```

### 6.3. Funcionamiento del tutorial

La configuración del recorrido se encuentra en el archivo `tutorial.js`.

El tutorial explica las siguientes funcionalidades:

1. Cómo crear una tarea.
2. Cómo funciona el tablero Kanban.
3. Cómo mover una tarjeta mediante Drag & Drop.
4. Cómo completar una tarea moviéndola a la columna correspondiente.

El recorrido se inicia al pulsar el botón de ayuda identificado mediante `btn-aide`.

## 7. Estructura del proyecto

```text
M0612_U1_PF/
│
├── node_modules/
│
├── app.js
├── index.html
├── package.json
├── package-lock.json
├── styles.css
├── tutorial.js
└── README.md
```

### Descripción de los archivos

- **index.html:** contiene la estructura HTML de la aplicación y las referencias a las bibliotecas externas.
- **styles.css:** contiene los estilos del tablero, las tarjetas, los botones, las notificaciones y el tutorial.
- **app.js:** contiene la lógica principal de gestión de tareas y la integración de SortableJS.
- **tutorial.js:** configura el tutorial interactivo mediante Driver.js.
- **package.json:** declara las dependencias del proyecto.
- **package-lock.json:** registra las versiones concretas de las dependencias instaladas.
- **README.md:** contiene la documentación del proyecto.

## 8. Instalación y ejecución

### Requisitos

- Un navegador web moderno.
- Visual Studio Code (recomendado).
- Conexión a Internet para cargar las bibliotecas externas mediante CDN.

### Pasos para ejecutar la aplicación

1. Descargar o clonar el proyecto.
2. Abrir la carpeta en Visual Studio Code.
3. Abrir el archivo `index.html` utilizando Live Server o un servidor local.
4. Comprobar que la aplicación se carga correctamente.

### Dependencias

El archivo `package.json` declara Driver.js como dependencia:

```json
{
  "dependencies": {
    "driver.js": "^1.14.0"
  }
}
```

La versión instalada queda registrada en `package-lock.json`.

En la configuración del proyecto, Driver.js se carga desde CDN en `index.html`. SortableJS también se carga mediante CDN.

## 9. Limitaciones actuales

La aplicación funciona en el navegador y no dispone de backend ni de conexión a una base de datos.

Las tareas se almacenan en una variable JavaScript llamada `state`.

Por este motivo, los datos no se guardan de forma permanente y se pierden al actualizar o cerrar la página.

## 10. Conclusión

Con esta nueva versión se ha mejorado la aplicación Kanban original mediante la integración de bibliotecas JavaScript externas.

SortableJS permite mejorar la interacción con las tareas mediante Drag & Drop, mientras que Driver.js facilita el aprendizaje de la aplicación gracias a un tutorial interactivo.

El resultado es una aplicación más completa, intuitiva y fácil de utilizar, manteniendo la estructura y la tecnología original del proyecto.