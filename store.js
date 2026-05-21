import db from './db.js';

function uid(prefix = '') {
  return prefix + Math.random().toString(36).slice(2, 10);
}

export function seedStore() {
  const count = db.prepare('SELECT COUNT(*) AS total FROM people').get().total;
  if (count > 0) return;

  const insertPerson = db.prepare('INSERT INTO people (id, name, phone) VALUES (?, ?, ?)');
  const insertTask = db.prepare('INSERT INTO tasks (id, person_id, type, date, status, note) VALUES (?, ?, ?, ?, ?, ?)');
  const today = new Date();
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  const inThreeDays = new Date(today); inThreeDays.setDate(today.getDate() + 3);

  insertPerson.run('p1', 'Laura', '34600111111');
  insertPerson.run('p2', 'Javi', '34600222222');
  insertPerson.run('p3', 'Marta', '34600333333');

  insertTask.run('t1', 'p1', 'leche', tomorrow.toISOString().slice(0, 10), 'pendiente', '2 bricks');
  insertTask.run('t2', 'p2', 'cafe', inThreeDays.toISOString().slice(0, 10), 'pendiente', '1 paquete');
}

export function getPeople() {
  return db.prepare('SELECT * FROM people ORDER BY name').all();
}

export function findPersonByPhone(phone) {
  return db.prepare('SELECT * FROM people WHERE phone = ?').get(phone);
}

export function registerPerson(phone, name) {
  const cleanName = name.trim();
  if (!cleanName) return { ok: false, message: 'Debes escribir tu nombre. Ejemplo: alta Carlos' };
  const existing = findPersonByPhone(phone);
  if (existing) return { ok: false, message: `Ya estabas dado de alta como ${existing.name}.` };
  db.prepare('INSERT INTO people (id, name, phone) VALUES (?, ?, ?)').run(uid('p'), cleanName, phone);
  return { ok: true, message: `Perfecto, ${cleanName}. Ya estás dado de alta en el bot.` };
}

export function getNextTask() {
  return db.prepare(`
    SELECT t.*, p.name AS person_name, p.phone AS person_phone
    FROM tasks t
    JOIN people p ON p.id = t.person_id
    WHERE t.status = 'pendiente'
    ORDER BY t.date ASC
    LIMIT 1
  `).get();
}

export function getPendingByPhone(phone) {
  return db.prepare(`
    SELECT t.*
    FROM tasks t
    JOIN people p ON p.id = t.person_id
    WHERE p.phone = ? AND t.status = 'pendiente'
    ORDER BY t.date ASC
  `).all(phone);
}

export function markDoneByPhone(phone) {
  const task = db.prepare(`
    SELECT t.*
    FROM tasks t
    JOIN people p ON p.id = t.person_id
    WHERE p.phone = ? AND t.status = 'pendiente'
    ORDER BY t.date ASC
    LIMIT 1
  `).get(phone);

  if (!task) return { ok: false, message: 'No tienes ningún turno pendiente.' };
  db.prepare('UPDATE tasks SET status = ? WHERE id = ?').run('hecho', task.id);
  return { ok: true, task };
}

export function getSummary() {
  const people = db.prepare('SELECT COUNT(*) AS total FROM people').get().total;
  const pending = db.prepare("SELECT COUNT(*) AS total FROM tasks WHERE status = 'pendiente'").get().total;
  const done = db.prepare("SELECT COUNT(*) AS total FROM tasks WHERE status = 'hecho'").get().total;
  const next = getNextTask();
  return { people, pending, done, next };
}

export function getTodayTasks() {
  const today = new Date().toISOString().slice(0, 10);
  return db.prepare(`
    SELECT t.*, p.name AS person_name, p.phone AS person_phone
    FROM tasks t
    JOIN people p ON p.id = t.person_id
    WHERE t.status = 'pendiente' AND t.date = ?
    ORDER BY p.name ASC
  `).all(today);
}

export function createTask({ personId, type, date, note = '' }) {
  db.prepare('INSERT INTO tasks (id, person_id, type, date, status, note) VALUES (?, ?, ?, ?, ?, ?)')
    .run(uid('t'), personId, type, date, 'pendiente', note);
}
