# Bot real de WhatsApp para turnos de leche y café

Esta versión ya está orientada a despliegue en **Render** o **Railway** y usa **SQLite** para guardar datos de forma más fiable que un JSON local.

## Funciones

- Webhook para WhatsApp Cloud API.
- Alta de usuarios por chat.
- Consulta del siguiente turno.
- Consulta de turnos propios.
- Marcado de turnos como hechos.
- Resumen del equipo.
- Recordatorios automáticos diarios con `node-cron`.
- Soporte de plantilla de WhatsApp si la ventana de 24 horas está cerrada.

## Comandos

- `alta Nombre`
- `turno`
- `mis turnos`
- `hecho`
- `resumen`
- `ayuda`

## Variables de entorno

Crea `.env` a partir de `.env.example`.

Obligatorias:
- `VERIFY_TOKEN`
- `WHATSAPP_TOKEN`
- `PHONE_NUMBER_ID`

Recomendadas:
- `REMINDER_HOUR=8`
- `REMINDER_MINUTE=30`
- `ENABLE_REMINDERS=true`
- `DB_FILE=./data/bot.sqlite`
- `REMINDER_TEMPLATE_NAME=nombre_de_tu_plantilla_aprobada`

## Desarrollo local

```bash
npm install
cp .env.example .env
npm start
```

Si quieres exponerlo localmente para probar el webhook:

```bash
ngrok http 3000
```

## Despliegue en Render

1. Sube este proyecto a GitHub.
2. En Render crea un nuevo **Web Service** conectando ese repositorio.
3. Usa:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Añade las variables de entorno desde el panel de Render.
5. Si quieres fijar versión de Node, Render permite hacerlo con `NODE_VERSION` o con configuración del proyecto.
6. Usa como webhook la URL pública de Render terminada en `/webhook`.

Archivo incluido: `render.yaml`.

## Despliegue en Railway

1. Sube el proyecto a GitHub.
2. En Railway crea un proyecto desde el repositorio.
3. Railway inyecta `PORT` automáticamente; el servidor ya lo lee.
4. Añade en Variables: `VERIFY_TOKEN`, `WHATSAPP_TOKEN`, `PHONE_NUMBER_ID`, `ENABLE_REMINDERS`, `DB_FILE` y las demás que uses.
5. Copia el dominio público de Railway y configúralo en Meta con `/webhook`.

## Meta y la ventana de 24 horas

Dentro de la ventana de atención de 24 horas puedes responder con mensajes normales al usuario. Fuera de esa ventana, para iniciar un mensaje necesitarás una plantilla aprobada por Meta. Por eso el proyecto incluye soporte opcional para `REMINDER_TEMPLATE_NAME`.

## Recomendación práctica

- Para arrancar rápido: despliega en Render.
- Para pruebas ágiles y cambios rápidos: Railway también encaja bien.
- Para producción más seria: añade panel admin, autenticación y base de datos gestionada.
