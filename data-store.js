import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const dataFile = path.join(dataDir, 'store.json');

const emptyStore = {
  people: [],
  tasks: []
};

function ensureStore() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify(emptyStore, null, 2));
}

export function readStore() {
  ensureStore();
  return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
}

export function writeStore(store) {
  ensureStore();
  fs.writeFileSync(dataFile, JSON.stringify(store, null, 2));
}

export function seedStore() {
  const store = readStore();
  if (!store.people.length && !store.tasks.length) {
    store.people = [
      { id: 'p1', name: 'Laura', phone: '34600111111' },
      { id: 'p2', name: 'Javi', phone: '34600222222' },
      { id: 'p3', name: 'Marta', phone: '34600333333' }
    ];
    const today = new Date();
    const date1 = new Date(today); date1.setDate(today.getDate() + 1);
    const date2 = new Date(today); date2.setDate(today.getDate() + 3);
    store.tasks = [
      { id: 't1', personId: 'p1', type: 'leche', date: date1.toISOString().slice(0,10), status: 'pendiente', note: '2 bricks' },
      { id: 't2', personId: 'p2', type: 'cafe', date: date2.toISOString().slice(0,10), status: 'pendiente', note: '1 paquete' }
    ];
    writeStore(store);
  }
}
