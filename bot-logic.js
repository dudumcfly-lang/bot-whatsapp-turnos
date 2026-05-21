import {
  findPersonByPhone,
  getNextTask,
  getPendingByPhone,
  getSummary,
  markDoneByPhone,
  registerPerson
} from './store.js';

function listHelp() {
  return [
    'Comandos disponibles:',
    'alta Nombre',
    'turno',
    'mis turnos',
    'hecho',
    'resumen',
    'ayuda'
  ].join('\n');
}

export function processIncomingMessage(phone, text) {
  const body = (text || '').trim();
  const lower = body.toLowerCase();

  if (lower === 'ayuda' || lower === 'menu' || lower === 'menú') return listHelp();

  if (lower.startsWith('alta ')) {
    return registerPerson(phone, body.slice(5)).message;
  }

  if (lower === 'turno') {
    const next = getNextTask();
    if (!next) return 'No hay turnos pendientes ahora mismo.';
    return `Siguiente turno: ${next.person_name} trae ${next.type} el ${next.date}. Nota: ${next.note || 'sin nota'}.`;
  }

  if (lower === 'mis turnos') {
    const person = findPersonByPhone(phone);
    if (!person) return 'Tu número no está registrado. Escribe: alta TuNombre';
    const tasks = getPendingByPhone(phone);
    if (!tasks.length) return 'No tienes turnos pendientes.';
    return ['Tus turnos pendientes:', ...tasks.map(t => `- ${t.type} el ${t.date}${t.note ? ` (${t.note})` : ''}`)].join('\n');
  }

  if (lower === 'hecho') {
    const person = findPersonByPhone(phone);
    if (!person) return 'Tu número no está registrado. Escribe: alta TuNombre';
    const result = markDoneByPhone(phone);
    if (!result.ok) return result.message;
    return `Perfecto. Marco como hecho tu turno de ${result.task.type} del día ${result.task.date}.`;
  }

  if (lower === 'resumen') {
    const summary = getSummary();
    const nextLine = summary.next ? `Siguiente: ${summary.next.person_name} trae ${summary.next.type} el ${summary.next.date}.` : 'No hay turnos pendientes.';
    return `Resumen del equipo:\n- Compañeros: ${summary.people}\n- Pendientes: ${summary.pending}\n- Hechos: ${summary.done}\n- ${nextLine}`;
  }

  const person = findPersonByPhone(phone);
  if (!person) return 'Hola. No te tengo registrado todavía. Escribe: alta TuNombre';
  return `Hola, ${person.name}. No he entendido el mensaje.\n\n${listHelp()}`;
}
