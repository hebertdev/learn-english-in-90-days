# Contribuir a DevEnglish 90

Son bienvenidas las mejoras de accesibilidad, lecciones, traducciones, pruebas y documentación. Consulta el [README](README.md) para instalar y ejecutar la aplicación.

## Informar de un problema o proponer una función

Busca incidencias similares en [GitHub Issues](https://github.com/hebertdev/learn-english-in-90-days/issues). Describe el objetivo, pasos para reproducirlo, resultado esperado y observado, navegador y sistema. Para un problema de contenido indica día, paso, texto y corrección propuesta. Para una función explica a quién ayuda y cómo se comprobaría.

No publiques `.env`, claves, URL de Apps Script, QR, enlaces de vinculación, grabaciones ni copias de estudiantes. Si detectas un problema de seguridad evita incluir detalles sensibles en público y contacta en privado con [Hebertdev](https://hebertdev.com).

## Preparar un cambio

1. Crea un fork y una rama descriptiva. Limita la propuesta a un objetivo y conserva la licencia MIT.
2. Mantén el modo local sin cuentas. Para cambios de persistencia comprueba que los datos anteriores sigan disponibles. Usa perfiles de prueba y servicios simulados.
3. Si editas una lección, conserva los identificadores y revisa la traducción, ejemplos, gramática y segmentos correspondientes en `src/data/alignments/`.
4. Ejecuta las comprobaciones y actualiza las guías si cambian botones o flujos. Abre una solicitud de cambios con motivo, pruebas ejecutadas, limitaciones y capturas sin datos personales si afecta a la interfaz.

## Verificación

```sh
pnpm lint
pnpm test
pnpm build
pnpm preview --host 127.0.0.1 --port 5478
```

Con la vista previa abierta, ejecuta en otra terminal:

```sh
pnpm check:ui
pnpm check:cloud
```

Las pruebas usan `playwright-core` y Chrome instalado en `/usr/bin/google-chrome`. Para otra ruta define `CHROME_BIN`. El micrófono y Google se simulan. Usa `CAPTURE=1 pnpm check:ui` para renovar las capturas de la guía. `node scripts/social.mjs` regenera la imagen social con Chrome y Google Fonts.

Aplica Prettier solo a los archivos que modifiques. Ejemplo:

```sh
pnpm exec prettier --write --single-quote --no-semi --print-width 110 src/App.tsx
```

Comprueba la navegación por teclado, los dos temas, una pantalla pequeña y la reapertura sin internet. Antes de publicar revisa `dist/index.html` con `SITE_URL` definido y confirma que la imagen sea pública.
