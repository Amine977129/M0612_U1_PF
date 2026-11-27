// let state = [
//   { id: '101', title: 'Dissenyar base de dades', description: 'Crear esquema ERD', status: 'todo' },
//   { id: '102', title: 'Configurar servidor Node', description: 'Express i CORS', status: 'in-progress' } 
  
// ];

// const board = document.getElementById('board');
// const form = document.getElementById('new-task-form');
// const template = document.getElementById('task-card-template');

// const containers = {
//   'todo': document.getElementById('todo-list'),
//   'in-progress': document.getElementById('in-progress-list'),
//   'done': document.getElementById('done-list')
// };

// document.addEventListener('DOMContentLoaded', () => {
//   initApp();
// });

// function initApp() {
//   renderAllTasks();
//   setupEventListeners();
//   setDragAndDrop();
//   updateTaskCount();
// }

// // function setDragAndDrop() {

// //   for (let status in containers) {
// // new Sortable(containers[status], {
// //   group: 'kanban',
// //   animation: 250,
// //   ghostClass: 'sortable-ghost',
// //   chosenClass: 'sortable-chosen',
// //   dragClass: 'sortable-drag',

// //       onEnd: function (event) {

// //         let id = event.item.dataset.taskId;
// //         let newStatus = event.to.id.replace('-list', '');

// //         let task = state.find(task => task.id === id);

// //         if (task) {
// //           task.status = newStatus;
// //         }

// //         event.item.querySelector('.task-status-select').value = newStatus;

// //         event.item.classList.toggle('completed', newStatus === 'done');
// //       }
// //     });

// //   }
// // }

// function setDragAndDrop() {
//   Object.values(containers).forEach(container => {
//     new Sortable(container, {
//       group: 'kanban',
//       animation: 250,
//       draggable: '.task-card',
//       filter: 'button, select',
//       preventOnFilter: false,

//       onEnd: function(event) {
//         const card = event.item;
//         const id = card.dataset.taskId;
//         const newStatus = event.to.id.replace('-list', '');

//         const task = state.find(t => t.id === id);

//         if (task) {
//           task.status = newStatus;
//         }

//         card.querySelector('.task-status-select').value = newStatus;
//         card.classList.toggle('completed', newStatus === 'done');
//       }
//     });
//   });
// }
// // MÒDUL 1 & 2
// function createTaskCard(task) {
//   // M1.1: Clonar el template
//   const clone = template.content.cloneNode(true);
//   const Card = clone.querySelector('.task-card');
//   // M2.1: Assignar l'ID a data-task-id
//   Card.dataset.taskId = task.id;
//   // M1.2: Títol i descripció
//   Card.querySelector('.task-title').textContent = task.title;
//   Card.querySelector('.task-desc').textContent = task.description;
//   // M2.2: Valor del select segons task.status
//   Card.querySelector('.task-status-select').value = task.status;
//   // M2.3: Classe 'completed' si status === 'done'
//   Card.classList.toggle('completed', task.status === 'done');
//   // M1.3: Retornar el node
//   return Card;
// }

// function renderAllTasks() {
//   // M1.4: Netejar els contenidors i renderitzar
//   containers['todo'].innerHTML = '';
//   containers['in-progress'].innerHTML = '';
//   containers['done'].innerHTML = '';

//   state.forEach(task => {
//     containers[task.status].appendChild(createTaskCard(task));
//   });
// }

// function showToast(message, type = 'success') {
//   const container = document.getElementById('toast-container');

//   const toast = document.createElement('div');
//   toast.className = `toast ${type}`;

//   const icon = type === 'success' ? '✓' : '🗑️';

//   toast.innerHTML = `
//     <span class="toast-icon">${icon}</span>
//     <span class="toast-message">${message}</span>
//   `;

//   container.appendChild(toast);

//   setTimeout(() => {
//     toast.classList.add('hide');

//     setTimeout(() => {
//       toast.remove();
//     }, 300);
//   }, 3000);
// }

// function setupEventListeners() {
//   form.addEventListener('submit', (e) => {
//     e.preventDefault();
//     // M2.4: Afegir nova tasca a 'state' i al DOM
//     const newTask = {
//       id: Date.now().toString(),
//       title: document.getElementById('task-title-input').value.trim(),
//       description: document.getElementById('task-desc-input').value.trim(),
//       status: document.getElementById('task-status-select').value
//     };
//     state.push(newTask);
//     containers[newTask.status].appendChild(createTaskCard(newTask));
//     form.reset();
//     updateTaskCount();
//   });

//   // M2.5: Delegació de 'change' per canviar l'estat
//   board.addEventListener('change', (e) => {
//     if (!e.target.matches('.task-status-select')) return;

//     const card = e.target.closest('.task-card');
//     const newStatus = e.target.value;
//     const id = card.dataset.taskId;

//     const task = state.find(t => t.id === id);
//     if (task) task.status = newStatus;

//     containers[newStatus].appendChild(card);
//     card.classList.toggle('completed', newStatus === 'done');
//   });

//   board.addEventListener('click', (e) => {
//     const target = e.target;

//     // M4: Acordió
//     const header = target.closest('.column-header');
//     if (header) {
//       const content = header.nextElementSibling;
//       const collapsed = content.classList.toggle('collapsed');
//       header.querySelector('.toggle-icon').textContent = collapsed ? '▲' : '▼';
//       return;
//     }

//     const card = target.closest('.task-card');
//     if (!card) return;

//     // M2: Botó eliminar
//     if (target.closest('.btn-delete')) {
//       const id = card.dataset.taskId;
//       state = state.filter(t => t.id !== id);
//       card.remove();
//       updateTaskCount();
//       return;
//     }

//     // M3: Pujar
//     if (target.matches('.btn-up')) {
//       const previousCard = card.previousElementSibling;
//       if (previousCard) {
//         card.parentElement.insertBefore(card, previousCard);
//       }
//       return;
//     }

//     // M3: Baixar
//     if (target.matches('.btn-down')) {
//       const nextCard = card.nextElementSibling;
//       if (nextCard) {
//         card.parentElement.insertBefore(nextCard, card);
//       }
//     }
//   });
// }

// // MÒDUL 5: WEB COMPONENT
// class TaskBadge extends HTMLElement {
//   constructor() {
//     super();
//     // M5.1: Shadow root
//     this.attachShadow({ mode: 'open' });
//   }

//   connectedCallback() { this.render(); }
//   static get observedAttributes() { return ['count']; }
//   attributeChangedCallback(name, oldValue, newValue) { if (oldValue !== newValue) this.render(); }

//   render() {
//     // M5.2: Renderització de l'etiqueta
//     const val = this.getAttribute('count') || '0';
//     this.shadowRoot.innerHTML = `
//       <style>
//         .badge {
//           background: #6d28d9;
//           color: white;
//           padding: 6px 14px;
//           border-radius: 999px;
//           font-family: sans-serif;
//           font-size: 14px;
//           font-weight: 600;
//         }
//       </style>
//       <span class="badge">Tasques: ${val}</span>
//     `;
//   }
// }
// // M5.4: Registrar el component
// customElements.define('task-badge', TaskBadge);

// function updateTaskCount() {
//   // M5.3: Actualitzar l'atribut count de #global-badge
//   const total = document.querySelectorAll('.task-card').length;
//   document.getElementById('global-badge').setAttribute('count', total);
// }




// ==========================================
// 1. STATE
// ==========================================

let state = [
  {
    id: '101',
    title: 'Dissenyar base de dades',
    description: 'Crear esquema ERD',
    status: 'todo'
  },
  {
    id: '102',
    title: 'Configurar servidor Node',
    description: 'Express i CORS',
    status: 'in-progress'
  }
];

// ==========================================
// 2. DOM ELEMENTS
// ==========================================

const board = document.getElementById('board');
const form = document.getElementById('new-task-form');
const template = document.getElementById('task-card-template');

const containers = {
  'todo': document.getElementById('todo-list'),
  'in-progress': document.getElementById('in-progress-list'),
  'done': document.getElementById('done-list')
};

// ==========================================
// 3. INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  renderAllTasks();
  setupEventListeners();
  setDragAndDrop();
  updateTaskCount();
}

// ==========================================
// 4. TOAST NOTIFICATIONS
// ==========================================


function showToast(message, type = 'success') {

    const container = document.getElementById('toast-container');

    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    // Logo
    const icon = document.createElement('div');
    icon.className = 'toast-icon';

    icon.textContent = type === 'success' ? '✓' : '🗑';

    // Text
    const content = document.createElement('div');
    content.className = 'toast-content';

    const title = document.createElement('strong');
    title.textContent = type === 'success'
        ? 'Success!'
        : 'Deleted!';

    const description = document.createElement('p');
    description.textContent = message;

    content.appendChild(title);
    content.appendChild(description);

    // Close button
    const closeButton = document.createElement('button');
    closeButton.className = 'toast-close';
    closeButton.textContent = '×';
    closeButton.setAttribute('aria-label', 'Fermer');

    // Progress bar
    const progress = document.createElement('div');
    progress.className = 'toast-progress';

    toast.append(icon, content, closeButton, progress);
    container.appendChild(toast);

    let hideTimer;

    function removeToast() {
        clearTimeout(hideTimer);

        if (toast.classList.contains('hide')) return;

        toast.classList.add('hide');

        setTimeout(() => toast.remove(), 300);
    }

    closeButton.addEventListener('click', removeToast);

    hideTimer = setTimeout(removeToast, 3500);
}


function showStatusToast(status) {
    const messages = {
        'todo': {
            message: 'La tarea se ha movido a Por hacer 📋'
        },
        'in-progress': {
            message: 'La tarea está en progreso ⚡'
        },
        'done': {
            message: '¡Enhorabuena! Tarea completada 🏆'
        }
    };

    const info = messages[status];

    if (!info) return;

    showToast(info.message, 'success');
}

// 
// 5. SORTABLEJS - DRAG AND DROP
// 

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

        if (task) {
          task.status = newStatus;
        }

        const statusSelect = card.querySelector('.task-status-select');

        if (statusSelect) {
          statusSelect.value = newStatus;
        }

        card.classList.toggle('completed', newStatus === 'done');
            showStatusToast(newStatus);

      }
    });

  });
}

// 
// 6. CREATE TASK CARD
// 

function createTaskCard(task) {

  const clone = template.content.cloneNode(true);

  const Card = clone.querySelector('.task-card');

  Card.dataset.taskId = task.id;

  Card.querySelector('.task-title').textContent = task.title;

  Card.querySelector('.task-desc').textContent = task.description;

  Card.querySelector('.task-status-select').value = task.status;

  Card.classList.toggle('completed', task.status === 'done');

  return Card;
}

// 
// 7. RENDER ALL TASKS
// 

function renderAllTasks() {

  containers['todo'].innerHTML = '';
  containers['in-progress'].innerHTML = '';
  containers['done'].innerHTML = '';

  state.forEach(task => {
    containers[task.status].appendChild(createTaskCard(task));
  });

}

// 
// 8. EVENT LISTENERS
// 


function setupEventListeners() {

  // 
  // ADD NEW TASK
  // 

  form.addEventListener('submit', (e) => {

    e.preventDefault();

    const titleInput = document.getElementById('task-title-input');
    const descriptionInput = document.getElementById('task-desc-input');

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();

    if (!title) {
      showToast('¡Por favor, introduce el título de la tarea!', 'error');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title: title,
      description: description,
      status: document.getElementById('task-status-select').value
    };

    state.push(newTask);

    containers[newTask.status].appendChild(createTaskCard(newTask));

    form.reset();

    updateTaskCount();

    showToast('¡Tarea añadida correctamente!', 'success');

  });


  // 
  // CHANGE TASK STATUS
  // 

  board.addEventListener('change', (e) => {

    if (!e.target.matches('.task-status-select')) return;

    const card = e.target.closest('.task-card');

    const newStatus = e.target.value;

    const id = card.dataset.taskId;

    const task = state.find(t => t.id === id);

    if (task) {
      task.status = newStatus;
    }

    containers[newStatus].appendChild(card);

    card.classList.toggle('completed', newStatus === 'done');

    showStatusToast(newStatus);

  });


  // 
  // BOARD CLICK EVENTS
  // 

  board.addEventListener('click', (e) => {

    const target = e.target;

    // COLLAPSE COLUMN

    const header = target.closest('.column-header');

    if (header) {

      const content = header.nextElementSibling;

      const collapsed = content.classList.toggle('collapsed');

      header.querySelector('.toggle-icon').textContent =
        collapsed ? '▲' : '▼';

      return;
    }

    const card = target.closest('.task-card');

    if (!card) return;


    // 
    // DELETE TASK
    // 

    if (target.closest('.btn-delete')) {

      const id = card.dataset.taskId;

      state = state.filter(t => t.id !== id);

      card.remove();

      updateTaskCount();

      showToast('¡Tarea eliminada correctamente!', 'error');

      return;
    }


    // 
    // MOVE TASK UP
    // 

    if (target.closest('.btn-up')) {

      const previousCard = card.previousElementSibling;

      if (previousCard) {
        card.parentElement.insertBefore(card, previousCard);
      }

      return;
    }


    // 
    // MOVE TASK DOWN
    // 

    if (target.closest('.btn-down')) {

      const nextCard = card.nextElementSibling;

      if (nextCard) {
        card.parentElement.insertBefore(nextCard, card);
      }

    }

  });

}


// 
// STATUS NOTIFICATIONS
// 

function showStatusToast(status) {

  const messages = {
    'todo': 'La tarea se ha movido a Por hacer 📋',
    'in-progress': 'La tarea está en progreso ⚡',
    'done': '¡Enhorabuena! La tarea se ha completado 🏆'
  };

  if (!messages[status]) return;

  showToast(messages[status], 'success');

}


// 
// 9. WEB COMPONENT - TASK BADGE
// 

class TaskBadge extends HTMLElement {

  constructor() {
    super();

    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  static get observedAttributes() {
    return ['count'];
  }

  attributeChangedCallback(name, oldValue, newValue) {

    if (oldValue !== newValue) {
      this.render();
    }

  }

  render() {

    const val = this.getAttribute('count') || '0';

    this.shadowRoot.innerHTML = `
      <style>
        .badge {
          background: #6d28d9;
          color: white;
          padding: 6px 14px;
          border-radius: 999px;
          font-family: sans-serif;
          font-size: 14px;
          font-weight: 600;
        }
      </style>

      <span class="badge">Tareas: ${val}</span>
    `;

  }

}


// REGISTER COMPONENT

customElements.define('task-badge', TaskBadge);


// 
// 10. UPDATE TASK COUNT
// 

function updateTaskCount() {

  const total = document.querySelectorAll('.task-card').length;

  document.getElementById('global-badge').setAttribute('count', total);

}
