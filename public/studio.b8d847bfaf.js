'use strict';

const projects = [
  {
    title: 'Invora', stack: 'Flutter / Firebase', file: 'invora',
    alt: 'Illustration of a barcode scanner, receipt printer and stock records',
    description: "Invora connects stock, GST billing and customer ledgers for mobile and electronics retailers. On Android or the web, a sale updates inventory and the corresponding financial records together.",
    detail: "The Flutter client sends posting requests to Firebase Functions. Firestore records the transaction and its request key together, so retrying a payment after an uncertain network response returns the existing result.",
    source: "https://github.com/vahid454/invora"
  },
  {
    title: 'Orbinex', stack: 'LLM APIs / Prompt orchestration', file: 'orbinex',
    alt: 'Illustrated prompt sheets branching into a quiz, meeting notes and a stock chart',
    description: "Orbinex connects a chat interface to tools and project documentation. A user can ask a question in natural language and receive information from a tool or retrieve relevant documentation for the answer.",
    detail: "The engine supports model providers including Ollama and Claude. Its MCP server exposes tools to the assistant. Related LLM prototypes explore quiz generation, meeting minutes and stock visualization.",
    source: "https://github.com/vahid454/orbinex"
  },
  {
    title: 'Smart Home', stack: 'Raspberry Pi / Android / WebSockets', file: 'home',
    alt: 'Illustration of a Raspberry Pi connected to a miniature room with a phone-controlled lamp',
    description: "This academic internship project links an Android app to home appliances over Wi-Fi. A Raspberry Pi runs the server so a user can send a command from the phone and see the appliance state.",
    detail: "The server models rooms, boards and connected equipment. WebSockets carry device updates back to connected clients, allowing the control interface to reflect a change after a command is issued.",
    source: "https://github.com/vahid454/Smart-Home-Automation"
  },
  {
    title: 'Database modeling', stack: 'SQL / AJAX', file: 'database',
    alt: 'Illustrated database schema with linked customer, order, order item and product tables',
    description: "The database modeling tool turns a visual schema into SQL. A user can arrange tables, define their fields and link related fields in a browser before generating a script from that model.",
    detail: "The application stores table, field and relationship metadata. The editor uses AJAX for changes, and the SQL generator uses those definitions to construct database scripts.",
    source: "https://github.com/vahid454/toad-data-modeler"
  }
];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const el = id => document.getElementById(id);
let coverIndex = 0;
let galleryIndex = 0;

function applyImage(element, project) {
  element.src = 'images/' + project.file + '.jpg';
  element.alt = project.alt;
}

function reveal(element, direction) {
  if (reducedMotion.matches) return;
  for (const animation of element.getAnimations()) animation.cancel();
  element.animate([
    { transform: 'perspective(900px) rotateY(' + direction * 13 + 'deg) translateX(' + direction * 10 + 'px)', opacity: 0.45, clipPath: 'inset(0 0 8% 0)' },
    { transform: 'perspective(900px) rotateY(0deg) translateX(0)', opacity: 1, clipPath: 'inset(0 0 0 0)' }
  ], {duration: 440, easing: 'cubic-bezier(.16,1,.3,1)'});
}

function turnCover(direction) {
  coverIndex = (coverIndex + direction + projects.length) % projects.length;
  const project = projects[coverIndex];
  applyImage(el('cover-image'), project);
  el('cover-name').textContent = project.title;
  el('cover-stack').textContent = project.stack;
  reveal(document.querySelector('.print'), direction);
}
el('previous').addEventListener('click', () => turnCover(-1));
el('next').addEventListener('click', () => turnCover(1));

const buttons = [...document.querySelectorAll('[data-id]')];
buttons.forEach((button, index) => button.addEventListener('click', () => {
  if (index === galleryIndex) return;
  const direction = Math.sign(index - galleryIndex);
  galleryIndex = index;
  const project = projects[index];
  buttons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
  applyImage(el('project-image'), project);
  el('project-title').textContent = project.title;
  el('stack').textContent = project.stack;
  el('description').textContent = project.description;
  el('project-detail').textContent = project.detail;
  el('project-source').href = project.source;
  el('project-source').setAttribute('aria-label', 'Source code for ' + project.title);
  el('project-link').hidden = index !== 0;
  reveal(el('card'), direction);
}));
