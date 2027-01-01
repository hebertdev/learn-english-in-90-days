# Arquitectura de DevEnglish 90

[Inicio](../README.md) · [Sincronización](sincronizacion.md) · [Pruebas y contribución](../CONTRIBUTING.md)

La aplicación es una SPA de React 19 y TypeScript. Vite empaqueta las lecciones junto con el cliente. El alojamiento sirve archivos estáticos; la práctica básica funciona sin servidor de aplicación. Cada perfil del navegador mantiene su propia base de datos. Las conexiones externas de estudio se configuran desde ese perfil.

```mermaid
flowchart TD
  A["main.tsx · recuperación y BrowserRouter"] --> B["App.tsx · rutas y consultas reactivas"]
  C["13 semanas · curriculum.ts"] --> B
  B --> D["Plan / DayWorkspace / Mi voz / Ajustes"]
  D --> E["Hooks de voz, tiempo y escritura"]
  D --> F["Dexie · DevEnglish90DB"]
  F -->|useLiveQuery| B
  F <-->|progreso sin audio| G["JSON v1"]
  F <--> H["cloud.ts"]
  H <-->|api.ts| I["Apps Script · Code.gs"]
  I <--> J["Sheets · copia e informes"]
  I <--> K["Drive · partes de audio"]
  D --> L["aiService.ts"]
  L -->|api.ts| M["Gemini / OpenRouter / OpenAI"]
```

## Seguir una sesión en el código

1. [`main.tsx`](../src/main.tsx) procesa la vinculación, monta el límite de errores y el enrutador. Registra el service worker solo en producción. [`App.tsx`](../src/App.tsx) observa ajustes, días y grabaciones con `useLiveQuery`. Las vistas de lección y ajustes se importan bajo demanda.
2. [`curriculum.ts`](../src/data/curriculum.ts) ordena los `DayLesson` por `dayId`. [`calendar2027.ts`](../src/utils/calendar2027.ts) calcula fechas locales, rachas y minutos por pasos marcados. La fecha de inicio mueve el calendario; el desbloqueo depende de la secuencia de días completados.
3. [`DayWorkspace.tsx`](../src/components/DayWorkspace.tsx) usa la modalidad guardada y presenta los bloques de [`components/blocks`](../src/components/blocks). Al continuar, marca el paso pendiente y busca el siguiente sin completar. El último devuelve al plan. `isDayCompleted` comprueba los cuatro pasos normales o los tres cortos según `mode`. `getMaxUnlockedDay` recorre desde el 1 hasta la primera lección incompleta o el día 90.
4. [`useWrittenAnswers`](../src/hooks/useWrittenAnswers.ts) agrupa cambios durante 300 ms, guarda por campo e intenta conservar pendientes al ocultar o abandonar la página. [`useAudioRecorder`](../src/hooks/useAudioRecorder.ts) administra el permiso, `MediaRecorder` y las pistas del micrófono. El formato depende del navegador.
5. [`srs.ts`](../src/utils/srs.ts) arma las tarjetas con las frases de repetición de los días N, N−1, N−3 y N−7. El estado de recuerdo sirve para filtrar. [`flashcardAnswer.ts`](../src/utils/flashcardAnswer.ts) compara el texto con el modelo; solicitar revisión de IA es una acción separada.

| URL | Resolución |
| --- | --- |
| `/` | `Plan`: calendario, próxima práctica y métricas. |
| `/voice` | `VoiceHistoryView`: grabaciones guardadas, filtros y análisis disponibles. |
| `/day/:dayId` | Día 1–90, primer paso pendiente según modalidad. `/day/0` redirige al 1. |
| `/day/:dayId/block/:block` | Paso de sesión completa, 1–4. |
| `/day/:dayId/survival/:step` | Paso corto: `reading`, `flashcards` o `speaking`. |

La URL de un paso no cambia por sí misma la modalidad guardada. Un día válido bloqueado redirige al máximo abierto. Una ruta desconocida o un paso inválido muestra `NotFoundView`. Ajustes y Tutor IA comparten un diálogo.

## Persistencia y compatibilidad

[`database.ts`](../src/db/database.ts) define **IndexedDB `DevEnglish90DB` versión 2**. El formato de intercambio sigue en **versión 1**. Consulta los [tipos](../src/types/curriculum.ts) y [esquemas Zod](../src/db/backup.ts) antes de cambiar cualquiera de ellos.

| Tabla y clave | Ejemplo de contenido | JSON | Google |
| --- | --- | --- | --- |
| `dayProgress` · `dayId` | Modalidad, pasos, respuestas, gramática, conversación y evaluaciones del día | Sí | Sheets |
| `flashcardReviews` · `id` | Estado y contador por `día::díaOrigen::índice` | Sí | Sheets |
| `flashcardAttempts` · `id` | Respuesta, audio y análisis de tarjeta | No | No |
| `audioRecordings` · `id` | Audio y evaluación de una frase, monólogo o control | No | Índice en Sheets, audio en Drive |
| `appSettings` · `key` | Solo `textModel`, `voiceModel`, `startDate`, `theme`, `speechRate`, `speechVoice` para intercambio | Selección | Selección |

Regrabar en la misma posición sustituye el registro: `day-1-shadow-0`, `day-1-speaking` y `day-30-checkpoint` son ejemplos. Cambiar el orden de las frases puede asociar audios y repasos existentes con otro texto.

- **Importación manual:** valida formato y duplicados y aplica `bulkPut` en una transacción. Conserva registros ausentes del archivo, grabaciones e intentos locales.
- **Restauración de Google:** reemplaza días, marcas, ajustes permitidos y grabaciones en una transacción. Los intentos de tarjetas del perfil permanecen, aunque el día restaurado tenga otras marcas.
- **Fuera de IndexedDB:** `localStorage` contiene claves, conexión, referencia de sincronización, preferencias automáticas, respaldo de pago y tema de arranque. `sessionStorage` puede contener borradores por pestaña y el indicador de restauración. [`signOut.ts`](../src/services/signOut.ts) distingue retirar credenciales de borrar todas las tablas.

## Integraciones y límites de confianza

**Google.** [`cloudConfig.ts`](../src/services/cloudConfig.ts) valida el destino y procesa el QR. [`cloud.ts`](../src/services/cloud.ts) compara una huella de la copia local (sin la fecha de exportación ni los bytes de audio) con la última guardada y consulta la revisión remota. Web Locks, cuando existe, coordina pestañas del mismo origen. [`api.ts`](../src/services/api.ts) envía `POST` con JSON `{ secret, payload }` como `text/plain` para evitar una solicitud previa `OPTIONS`.

El [script](../google/Code.gs) verifica el secreto y usa un bloqueo de script. `read` con `checkOnly` valida el acceso; `read` con revisión permite omitir una copia sin cambios. `upload` y `download` transfieren partes; `write` compara la revisión antes de publicar una nueva. Al descargar se verifican tamaños, revisión y cambios locales antes de restaurar. No hay una transacción distribuida entre Drive, Sheets y el dispositivo. Véase la [guía operativa](sincronizacion.md).

**Tutor.** [`models.ts`](../src/services/models.ts) separa modelos de texto y audio. [`reviews.ts`](../src/services/reviews.ts) coordina revisiones; [`aiService.ts`](../src/services/aiService.ts) construye solicitudes y procesa respuestas con ayuda de `feedback.ts`, `structured.ts` y `rubric.ts`. [`prepareAudio.ts`](../src/services/prepareAudio.ts) envía formatos compatibles directamente en ciertos casos de Gemini y puede cargar un codificador MP3. Las peticiones salen del navegador al proveedor. La app actual guarda las claves localmente; las operaciones `keys` y `store` presentes en el script no forman parte del flujo del cliente.

## Producción y modo sin conexión

`pnpm build` comprueba tipos, ejecuta Vite y después [`precache.mjs`](../scripts/precache.mjs). Este último inserta la lista de recursos y el identificador de versión en `dist/sw.js`. [`sw.js`](../public/sw.js) intenta la red para navegaciones y usa el HTML guardado si falla. Para recursos compilados busca primero en caché y conserva una versión anterior para pestañas abiertas. Las respuestas externas y los POST quedan fuera de esta caché.

Despliega desde la raíz, con redirección interna a `index.html` para enlaces profundos. Si añades un proveedor, revisa también `connect-src` en [Netlify](../netlify.toml) y [Vercel](../vercel.json). Una prueba local con Vite no valida las cabeceras del alojamiento.
