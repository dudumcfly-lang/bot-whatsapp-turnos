import cron from 'node-cron';
import { getTodayTasks } from './store.js';
import { sendWhatsAppText, sendTemplateReminder } from './whatsapp.js';

function cronExpr() {
  const minute = process.env.REMINDER_MINUTE || '30';
  const hour = process.env.REMINDER_HOUR || '8';
  return `${minute} ${hour} * * *`;
}

export function startReminders() {
  const enabled = (process.env.ENABLE_REMINDERS || 'true') === 'true';
  if (!enabled) return;

  cron.schedule(cronExpr(), async () => {
    const tasks = getTodayTasks();
    for (const task of tasks) {
      const message = `Recordatorio: hoy te toca traer ${task.type}. ${task.note ? `Nota: ${task.note}. ` : ''}Cuando lo dejes en la oficina, responde: hecho`;
      try {
        await sendWhatsAppText(task.person_phone, message);
      } catch (error) {
        console.error('Fallo en recordatorio normal:', error.response?.data || error.message);
        const templateName = process.env.REMINDER_TEMPLATE_NAME;
        if (templateName) {
          try {
            await sendTemplateReminder(task.person_phone, templateName, 'es');
          } catch (templateError) {
            console.error('Fallo en plantilla:', templateError.response?.data || templateError.message);
          }
        }
      }
    }
  });

  console.log('Recordatorios programados con cron:', cronExpr());
}
