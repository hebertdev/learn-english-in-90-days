# DevEnglish 90

[![Licencia MIT · Node.js 24 o superior · TypeScript 7](docs/images/badges.svg)](LICENSE)

**Inglés para desarrolladores hispanohablantes en 90 lecciones.** Practica cómo presentarte, conversar y explicar tu trabajo en inglés. Cada día combina comprensión, voz y repaso en una sesión de dos horas o una versión de 25 minutos. Puedes empezar sin cuenta ni clave de IA.

![Plan de estudio con diagnóstico, avance y calendario](docs/images/plan.png)

[Instalación](#instalación) · [Guía de sincronización](docs/sincronizacion.md) · [Contribuir](CONTRIBUTING.md) · [Auditoría](docs/auditoria.md)

## Primera práctica

<img align="right" src="docs/images/leccion.png" width="215" alt="Meta del día 1 con una frase de ejemplo en inglés y español" />

1. Abre **Mi plan**. En **Ajustes → Empezar hoy → Guardar ajustes** puedes cambiar el inicio previsto (1 de enero de 2027) sin perder avances.
2. El **día 0** es opcional. Graba una presentación de 60 segundos para compararla con los controles de los días 30, 60 y 90. También puedes abrir directamente el **día 1**.
3. Despliega **Meta del día** y prueba el ejemplo. Escucha sin mirar la traducción, repite al mismo ritmo, escribe y graba una respuesta propia. Termina con tarjetas y gramática.
4. Pulsa **Completar y continuar** al acabar cada paso. La sesión corta incluye lectura, tarjetas y voz. Al completar una modalidad se abre el siguiente día. Los pasos de cada modalidad se marcan por separado.
5. En **Mi voz** compara grabaciones. En **Mi plan** puedes repasar lecciones abiertas y consultar errores frecuentes si el tutor los ha identificado.

<br clear="right" />

Los tres tramos son Fundamentos (1–31), Conversación (32–59) e Inglés profesional (60–90). Los niveles de las actividades son orientativos. El calendario muestra horas estimadas según los pasos marcados.

## Instalación

### Si solo quieres estudiar

El dominio configurado para producción es `https://devenglish90.hebertdev.com`. También puedes [ejecutarla localmente](#ejecución-local).

- **Chrome o Edge:** usa **Descargar app** cuando aparezca o la opción de instalación del navegador. En móvil el botón puede mostrar solo el icono.
- **Safari en iPhone o iPad:** Compartir → Añadir a pantalla de inicio. Si el navegador no permite instalar, guarda un marcador.
- **Sin conexión:** en una compilación de producción, abre la app con internet y deja que termine la descarga antes de cerrar. El navegador guarda las lecciones para uso local mientras conserve la caché. Google, el tutor y algunas voces requieren conexión.
- **Micrófono:** acepta el permiso al grabar. Si falla, comprueba los permisos del sitio, el dispositivo de entrada y que uses HTTPS o localhost. Para escuchar, instala una voz inglesa en tu sistema si hace falta.

### Ejecución local

Necesitas Git, [Node.js](https://nodejs.org/) 24 o superior y [pnpm](https://pnpm.io/installation) (probado con 12). Abre una terminal y ejecuta:

```sh
git clone https://github.com/hebertdev/learn-english-in-90-days.git
cd learn-english-in-90-days
pnpm install --frozen-lockfile
pnpm dev
```

Si descargaste el ZIP, descomprímelo y abre la terminal en esa carpeta; empieza con `pnpm install --frozen-lockfile`. Abre la dirección que imprima Vite, habitualmente `http://localhost:5173`. Detén el servidor con Ctrl+C. El modo de desarrollo no registra el service worker. No necesitas `.env`, servidor de cuentas ni claves para practicar.

Para probar la versión instalable:

```sh
pnpm build
pnpm preview --host 127.0.0.1 --port 5478
```

Abre `http://127.0.0.1:5478`. Cada navegador, perfil, dominio y puerto tiene almacenamiento independiente. Si cambias de dirección, lleva antes una copia.

## Datos, sincronización y privacidad

- **Local:** IndexedDB guarda progreso y grabaciones. En **Ajustes → Exportar** descarga un JSON con progreso, tarjetas y preferencias, **sin archivos de audio**. **Importar** actualiza los registros incluidos. Guarda una copia antes de cambiar de perfil o borrar datos. Evita la navegación privada para estudiar a largo plazo.
- **Google opcional:** en **Ajustes → Google Drive** genera un secreto, instala [Code.gs](google/Code.gs) en tu cuenta, guarda la URL `/exec` y pulsa **Sincronizar ahora**. La [guía ilustrada](docs/sincronizacion.md) explica permisos, QR, conflictos, límites y recuperación. Las grabaciones guardadas se incluyen en esta modalidad.
- **Tutor opcional:** abre **Tutor IA**, introduce tu clave de Gemini, OpenRouter u OpenAI, pulsa **Validar y guardar**, elige modelos y guarda los ajustes. Las claves se guardan en `localStorage`. El navegador envía las consultas y, para evaluaciones de voz, audio al proveedor elegido. Revisa su política de datos, cuotas y posibles cargos antes de usarlo o activar el respaldo de pago. Evita información confidencial.

La interfaz solicita fuentes a Google Fonts. La síntesis de voz depende del navegador y puede usar servicios remotos. Las credenciales locales son accesibles desde tu perfil y desde el código del sitio: utiliza una instalación de confianza.

## Publicación y configuración

Publica `dist/` en la raíz de un sitio HTTPS con las rutas de la aplicación redirigidas a `/index.html`. Se incluyen [Vercel](vercel.json) y [Netlify](netlify.toml). Usa `pnpm build` para incluir la lista de archivos sin conexión.

La compilación usa **`SITE_URL=https://devenglish90.hebertdev.com`** por defecto. Para publicar en otro dominio, cambia `SITE_URL` en el entorno de compilación o copia [.env.example](.env.example) a `.env` y escribe el origen HTTPS sin rutas. Vite genera el enlace canónico, `og:url`, datos estructurados, rutas absolutas de la [imagen social](public/devenglish-90.png), `robots.txt` y `sitemap.xml`. El mapa solo incluye la portada porque las rutas internas comparten el mismo HTML. Tras publicar, verifica el dominio en Google Search Console y envía `sitemap.xml`. No incluyas claves de usuarios en el despliegue.

## Arquitectura

Aplicación estática con React, TypeScript, Vite, Tailwind CSS y React Router. Usa Dexie para IndexedDB, Zod para validación y las API web de voz y grabación.

| Ruta                             | Contenido                                          |
| -------------------------------- | -------------------------------------------------- |
| `src/App.tsx`, `src/components/` | Rutas, plan, lecciones, historial y ajustes        |
| `src/data/`                      | 13 semanas y correspondencias bilingües            |
| `src/hooks/`                     | Voz, micrófono, temporizador, borradores y PWA     |
| `src/db/`, `src/services/`       | Datos, copias, sincronización, tutor y rúbrica     |
| `google/`                        | Implementación opcional de Apps Script             |
| `public/`                        | Iconos, imagen social, manifiesto y service worker |
| `scripts/`, `docs/`              | Compilación, pruebas y guías                       |

## Comunidad y licencia

Creación: [Hebertdev](https://hebertdev.com) · Marca: [TinkuLabs](https://tinkulabs.com). El mantenimiento se coordina en el [repositorio oficial](https://github.com/hebertdev/learn-english-in-90-days). Consulta [cómo contribuir y probar](CONTRIBUTING.md) o [abre una incidencia](https://github.com/hebertdev/learn-english-in-90-days/issues) para informar de errores y proponer funciones.

Proyecto Open Source bajo [licencia MIT](LICENSE). Puedes utilizar, estudiar, modificar y distribuir el proyecto conservando el aviso de copyright y la licencia.
