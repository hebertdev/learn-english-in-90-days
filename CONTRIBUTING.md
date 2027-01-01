# Contribuir a DevEnglish 90

Son bienvenidas las mejoras de accesibilidad, lecciones, traducciones, pruebas y documentación. Consulta el [README](README.md#ejecución-local), el [mapa del código](docs/arquitectura.md), las [prioridades propuestas](docs/auditoria.md#trabajo-propuesto) y el [código de conducta](CODE_OF_CONDUCT.md).

Para empezar sin tocar código, sigue la primera práctica con un perfil vacío o revisa una frase bilingüe. Un informe reproducible también es una contribución. Para cambios de esquema, proveedores o sincronización, abre primero una propuesta y explica la compatibilidad con las copias anteriores.

## Informar de un problema o proponer una función

Busca incidencias similares en [GitHub Issues](https://github.com/hebertdev/learn-english-in-90-days/issues). Describe el objetivo, pasos para reproducirlo, resultado esperado y observado, navegador y sistema. Para un problema de contenido indica día, paso, texto y corrección propuesta. Para una función explica a quién ayuda y cómo se comprobaría.

Usa los [formularios de error, contenido o propuesta](https://github.com/hebertdev/learn-english-in-90-days/issues/new/choose). No publiques `.env`, claves, URL de Apps Script, QR, enlaces de vinculación, grabaciones ni copias de estudiantes. Para riesgos de seguridad sigue [SECURITY.md](SECURITY.md).

## Preparar un cambio

1. Crea un fork y una rama descriptiva. Limita la propuesta a un objetivo y conserva la licencia MIT.
2. Mantén el modo local sin cuentas. Para cambios de persistencia comprueba que los datos anteriores sigan disponibles. Usa perfiles de prueba y servicios simulados.
3. Si editas una lección, conserva los identificadores y revisa la traducción, ejemplos, gramática y segmentos correspondientes en `src/data/alignments/`.
4. Ejecuta las comprobaciones y actualiza las guías si cambian botones o flujos. Abre una solicitud de cambios con motivo, pruebas ejecutadas, limitaciones y capturas sin datos personales si afecta a la interfaz.

Ejemplo desde tu fork (sustituye `TU_USUARIO`):

```sh
git clone https://github.com/TU_USUARIO/learn-english-in-90-days.git
cd learn-english-in-90-days
git remote add upstream https://github.com/hebertdev/learn-english-in-90-days.git
git switch -c docs/aclarar-respaldo
pnpm install --frozen-lockfile
pnpm dev
```

Tras verificar el cambio, selecciona solo los archivos pertinentes. Por ejemplo:

```sh
git add docs/problemas.md
git diff --cached
git commit -m "docs: aclarar qué incluye el respaldo"
git push -u origin docs/aclarar-respaldo
```

Abre un pull request hacia `hebertdev/learn-english-in-90-days:master`. Enlaza la incidencia con `Closes #123` si la resuelve. Indica qué comprobaciones omitiste y por qué. Usa material propio o con permisos compatibles con MIT y conserva las atribuciones. No subas `dist/` ni reformatees archivos ajenos al cambio.

## Corregir una lección

1. Busca `dayId` en `src/data/week*.ts`. Revisa el par inglés/español, el glosario, la respuesta modelo y los ejemplos que reutilicen la frase. Mantén identificadores y orden de las frases de repetición: las grabaciones y tarjetas dependen del índice.
2. Las lecturas se alinean por día y posición en `src/data/alignments/weekN.ts`. Para otras frases, `extraWeekN.ts` usa la clave de [`hashSentencePair`](src/data/alignments/hash.ts). Para calcularla desde la raíz, sustituye ambos textos completos:

   ```sh
   node --input-type=module -e "import { hashSentencePair } from './src/data/alignments/hash.ts'; console.log(hashSentencePair('Hello.', 'Hola.'))"
   ```

3. Comprueba los pares en ambos sentidos, incluidos auxiliares y expresiones compuestas. Ejecuta `node --test scripts/lessons.test.mjs` y prueba la traducción en la interfaz. Si cambia un texto usado por `scripts/check-ui.mjs`, conserva la intención de la prueba al actualizarlo.

## Verificación

```sh
pnpm lint
pnpm test
pnpm build
pnpm preview --host 127.0.0.1 --port 5478 --strictPort
```

Con la vista previa abierta, ejecuta en otra terminal:

```sh
pnpm check:ui
pnpm check:cloud
```

Las pruebas usan `playwright-core` y Chrome instalado en `/usr/bin/google-chrome`. Para otra ruta define `CHROME_BIN` antes de ejecutar los comandos: `export CHROME_BIN="/ruta/a/chrome"` en Bash o `$env:CHROME_BIN = 'C:\ruta\chrome.exe'` en PowerShell. Las pruebas abren perfiles aislados y simulan micrófono, Google y respuestas de IA. No requieren `.env`. El [flujo de GitHub Actions](.github/workflows/ci.yml) ejecuta las comprobaciones en Linux.

| Cambio | Comprobación adicional |
| --- | --- |
| Interfaz | Navega solo con Tab, Mayús+Tab, Enter y Escape. Prueba ambos temas, 320 px, zoom y foco tras cerrar un diálogo. |
| Copias o esquema | Prueba un JSON anterior y uno inválido en un perfil vacío. Comprueba que el rechazo no cambia datos. Revisa `scripts/backup.test.mjs` y `scripts/check-cloud.mjs`. |
| Proveedores o Apps Script | Añade casos simulados en `scripts/api.test.mjs`. Si cambia el despliegue, documenta cómo actualizar sin perder propiedades. |
| Guías y capturas | Verifica enlaces, nombres de botones y texto alternativo. En Bash, `CAPTURE=1 pnpm check:ui` sobrescribe plan y lección; `node scripts/capturas.mjs` regenera repetición y repaso. Ambos requieren la vista previa. |

Aplica Prettier solo a los archivos que modifiques. Ejemplo:

```sh
pnpm exec prettier --write --single-quote --no-semi --print-width 110 src/App.tsx
```

## Antes de publicar

- Revisa el diff por secretos y confirma que los archivos nuevos necesarios para compilar estén incluidos. Prueba el PR desde una copia limpia.
- Compila con el `SITE_URL` final. Revisa canonical, imagen social, `robots.txt` y `sitemap.xml`. `node scripts/social.mjs` regenera la imagen social con Chrome y Google Fonts.
- Verifica en HTTPS la recarga directa de `/day/1`, la actualización desde la versión previa y la reapertura sin internet. Conserva una copia de prueba anterior para comprobar migraciones.
- Resume cambios, límites y pasos de actualización en las notas de la versión. Si cambia `Code.gs`, indica si hay que publicar una nueva implementación o versión.
