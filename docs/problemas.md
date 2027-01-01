# Resolución de problemas

[Instalación](../README.md#instalación) · [Google y conflictos](sincronizacion.md#problemas-frecuentes) · [Comunicar un fallo](../CONTRIBUTING.md)

**Protege los datos antes de intentar reparar la app.** Si todavía abre, exporta desde Ajustes y conserva el navegador original. El JSON excluye grabaciones e intentos de tarjetas. Evita borrar los datos del sitio, desinstalar o forzar una restauración mientras investigas.

## Estudio y datos

| Síntoma | Qué hacer y cómo verificarlo |
| --- | --- |
| El plan parece vacío | Vuelve al mismo perfil, protocolo, dominio y puerto. `localhost` y `127.0.0.1` son distintos. Revisa si usabas una ventana privada. Si conservas un JSON, pruébalo en otro perfil vacío. |
| «No se pudo abrir tu plan» | Permite almacenamiento del sitio e IndexedDB, comprueba espacio y pulsa **Volver a intentar**. Libera espacio fuera de la aplicación. [Ver pantalla de recuperación](images/recuperacion.png). |
| No aparece el día siguiente | Revisa los pasos pendientes de la modalidad activa y pulsa **Completar y continuar**. El temporizador y la fecha del calendario no completan los pasos. |
| El calendario no empieza hoy | En **Ajustes → Empezar hoy → Guardar ajustes** cambia la fecha. El texto de las lecciones sigue siendo el del curso. |
| El JSON es rechazado | Comprueba que sea una exportación original v1 de hasta 20 MB. Vuelve a exportar desde el origen si faltan campos o hay duplicados. No concatenes dos archivos. |
| Faltan audios tras importar | El JSON no los contiene. Para monólogos, controles y repeticiones, comprueba **Mi voz** en el origen y usa la [sincronización](sincronizacion.md). Los intentos de tarjeta solo están en el navegador donde se hicieron. |
| Quiero dejar el equipo a otra persona | Usa perfiles separados. Si aparece **Cerrar sesión**, la opción predeterminada conserva las prácticas. Lee [qué elimina cada opción](sincronizacion.md#cerrar-sesión-en-este-navegador) antes de confirmar. |

## Audio, tutor e instalación

- **No graba:** usa HTTPS o localhost. Habilita el micrófono en el sistema y en los permisos del sitio. Cierra otras aplicaciones de grabación, recarga y prueba una frase breve en **Escucha y repite**. Detén la grabación y reprodúcela. Se requieren `getUserMedia` y `MediaRecorder`.
- **No se escucha la lectura:** comprueba el volumen, la salida de audio y las voces en inglés del sistema. Selecciona otra voz en Ajustes. Si solo falla sin internet, prueba una voz instalada localmente.
- **El tutor no responde:** en **Tutor IA** usa **Probar conexión** si hay una clave guardada. Revisa modelo de texto y de voz por separado, cuota y disponibilidad del proveedor. Una clave válida no garantiza acceso al modelo. Un error al analizar un audio largo puede deberse al límite de 10 minutos de la conversión MP3. Prueba un audio breve sin información personal.
- **No aparece «Descargar app»:** depende del navegador y del estado de instalación. En iOS usa Safari → Compartir → Añadir a pantalla de inicio. Para probar sin conexión usa la [vista previa de producción](../README.md#ejecución-local); abre una lección con red, espera la activación del service worker, desconecta y recarga.
- **Google solicita acceso o muestra un conflicto:** consulta [permisos, versión de Apps Script y recuperación](sincronizacion.md). Abrir `/exec` como página hace una solicitud GET; la aplicación comprueba el script por POST al guardar la conexión.

## Desarrollo y publicación

| Síntoma | Comprobación |
| --- | --- |
| Falla la instalación | Verifica `node -v` (≥24) y `pnpm -v` (probado con 12). Ejecuta `pnpm install --frozen-lockfile` desde la carpeta que contiene `package.json`. Si el archivo de bloqueo no coincide, comprueba que ambos archivos procedan de la misma revisión. |
| Vite rechaza `SITE_URL` | La variable es opcional. Usa un origen como `https://ingles.example.org`, sin ruta, consulta ni fragmento. Revisa el entorno de la terminal además de `.env` y reinicia Vite. |
| Vite detecta otra vista previa o el puerto está ocupado | Verifica si `http://127.0.0.1:5478` ya sirve este proyecto. Reutiliza esa vista previa tras compilar o detén tu proceso anterior con Ctrl+C. Las pruebas apuntan al puerto 5478. |
| Playwright no encuentra el navegador | `playwright-core` necesita un ejecutable de Chrome. Define `CHROME_BIN` como se indica en [Contribuir](../CONTRIBUTING.md#verificación). |
| La portada abre pero `/day/1` devuelve 404 al recargar | Configura el servidor para servir `index.html` en las rutas de la SPA sin cambiar la URL. Comprueba que `/sw.js` y los archivos de `/assets/` sigan devolviendo JavaScript o CSS, no HTML. |
| El proveedor funciona en local pero falla al publicar | Examina las restricciones `connect-src` del alojamiento y las redirecciones de Apps Script. Contrasta con `netlify.toml` o `vercel.json`. No compartas encabezados, cuerpos de solicitudes ni archivos HAR. |

Si persiste, indica versión del navegador, sistema, ruta sin parámetros, pasos y mensaje depurado en una [incidencia](https://github.com/hebertdev/learn-english-in-90-days/issues/new/choose). Si implica exposición de información, usa la [vía privada](../SECURITY.md).
