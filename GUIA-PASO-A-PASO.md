# Guía simple para principiantes

Esta guía está pensada para que subas el bot a GitHub y lo publiques en Render sin liarte.

## 1) Subir el proyecto a GitHub

GitHub permite crear un repositorio nuevo desde el botón **New repository** y luego subir tus archivos allí.

### Opción fácil desde la web

1. Entra en GitHub y haz clic en **New repository**.
2. Ponle un nombre, por ejemplo: `bot-whatsapp-turnos`.
3. Elige si quieres que sea privado o público.
4. Crea el repositorio.
5. Descomprime el ZIP del proyecto en tu ordenador.
6. Dentro del repositorio en GitHub, usa la opción **uploading an existing file** o **Add file > Upload files**.
7. Sube todos los archivos del proyecto.
8. Pulsa **Commit changes**.

## 2) Crear la cuenta en Render

Render permite desplegar una app Node/Express conectando tu repositorio de GitHub.

1. Entra en Render.
2. Inicia sesión.
3. Pulsa **New +**.
4. Elige **Web Service**.
5. Conecta tu cuenta de GitHub.
6. Selecciona el repositorio `bot-whatsapp-turnos`.

## 3) Configurar el servicio en Render

Según la documentación de Render, para una app Node debes indicar el comando de instalación y el de arranque.

Pon estos valores:

- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment:** `Node`

Si te pregunta por la versión de Node, usa la 20 o superior.

## 4) Añadir variables de entorno en Render

Render gestiona secretos y variables desde el panel del servicio.

Añade estas variables:

- `VERIFY_TOKEN=pon_un_texto_largo_y_secreto`
- `WHATSAPP_TOKEN=tu_token_de_meta`
- `PHONE_NUMBER_ID=tu_phone_number_id`
- `ENABLE_REMINDERS=true`
- `REMINDER_HOUR=8`
- `REMINDER_MINUTE=30`
- `DB_FILE=./data/bot.sqlite`

Opcional:

- `REMINDER_TEMPLATE_NAME=nombre_de_tu_plantilla`

## 5) Sacar la URL pública de Render

Cuando Render termine el despliegue, te dará una URL pública, por ejemplo:

`https://bot-whatsapp-turnos.onrender.com`

Tu webhook será:

`https://bot-whatsapp-turnos.onrender.com/webhook`

## 6) Configurar Meta for Developers

Meta pide una URL del webhook y un **verify token** que debe coincidir exactamente con el que tú hayas puesto en tu app.

Pasos:

1. Entra en Meta for Developers.
2. Crea una app Business.
3. Añade el producto **WhatsApp**.
4. Busca la sección **Webhook**.
5. En **Callback URL** pega tu URL terminada en `/webhook`.
6. En **Verify Token** pega exactamente el mismo valor que pusiste en `VERIFY_TOKEN` en Render.
7. Guarda y verifica.

## 7) Añadir los datos de WhatsApp Cloud API

En el panel de WhatsApp Cloud API de Meta encontrarás el token y el identificador del número.

Copia esos valores a Render:

- `WHATSAPP_TOKEN`
- `PHONE_NUMBER_ID`

## 8) Probar el bot

Cuando todo esté conectado:

1. Escribe por WhatsApp al número configurado en Meta.
2. Manda: `ayuda`
3. Luego prueba:
   - `alta TuNombre`
   - `turno`
   - `mis turnos`
   - `hecho`
   - `resumen`

## 9) Si falla la verificación

Lo más habitual es uno de estos errores:

- La URL no termina en `/webhook`
- `VERIFY_TOKEN` no coincide exactamente
- El servicio de Render no ha terminado de desplegar
- Faltan variables de entorno

## 10) Orden recomendado para que no te líes

1. Sube ZIP a GitHub.
2. Despliega en Render.
3. Copia URL pública.
4. Configura webhook en Meta.
5. Añade token y phone number ID en Render.
6. Prueba el bot en WhatsApp.

## 11) Consejo práctico

Primero haz que funcione sin recordatorios automáticos. Después ya activas plantillas y automatizaciones más avanzadas.
