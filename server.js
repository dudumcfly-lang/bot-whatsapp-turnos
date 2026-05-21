import 'dotenv/config';
import express from 'express';
import { processIncomingMessage } from './bot-logic.js';
import { seedStore, getSummary } from './store.js';
import { sendWhatsAppText } from './whatsapp.js';
import { startReminders } from './reminders.js';

const app = express();
app.use(express.json());
seedStore();
startReminders();

app.get('/', (_req, res) => {
  res.send('Bot de WhatsApp de leche y café funcionando.');
});

app.get('/health', (_req, res) => {
  res.json({ ok: true, summary: getSummary() });
});

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === process.env.VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

app.post('/webhook', async (req, res) => {
  try {
    const entry = req.body?.entry?.[0];
    const change = entry?.changes?.[0];
    const message = change?.value?.messages?.[0];
    if (!message) return res.sendStatus(200);

    const from = message.from;
    const text = message.text?.body || '';
    const reply = processIncomingMessage(from, text);
    await sendWhatsAppText(from, reply);
    return res.sendStatus(200);
  } catch (error) {
    console.error(error.response?.data || error.message);
    return res.sendStatus(500);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
