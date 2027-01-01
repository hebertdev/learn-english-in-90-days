# Evaluación de DevEnglish 90

[Proyecto](../README.md) · [Arquitectura](arquitectura.md) · [Cómo contribuir](../CONTRIBUTING.md)

**Conclusión:** es posible estudiar, grabar la voz, repasar y avanzar sin configurar servicios externos. El mayor riesgo para quien estudia es asumir que «Sincronizado» incluye toda su práctica. Para quien contribuye, los puntos más delicados son los identificadores ligados al contenido, el alcance de cada copia y la concentración de responsabilidades en Ajustes.

## Alcance y evidencia

Revisión del árbol de trabajo basado en `a17e406`, con cambios locales posteriores, incluido el inicio en el día 1 y la revisión de tarjetas. Las cifras corresponden a esta revisión y pueden cambiar. La evaluación sustituye el inventario histórico que todavía describía una sesión de diagnóstico independiente.

| Comprobación local | Resultado y alcance |
| --- | --- |
| Instalación | Node 26.15.1 y pnpm 12.30.1 en Linux. Instalación en un directorio temporal con `--offline --frozen-lockfile` y paquetes del almacén local. Sin prueba de descarga desde cero. |
| `pnpm lint`, `pnpm test` | Oxlint sin errores y 18 pruebas aprobadas: contenido, alineaciones, gramática, tarjetas, copias, proveedores, rúbrica, vinculación y script simulado. |
| `pnpm build` | Tipos y compilación correctos. Vite advierte de dos fragmentos superiores a 500 kB minificados. Véanse las cifras abajo. |
| `pnpm check:ui` | Chrome con micrófono y respuestas de IA simulados. Dos modalidades, rutas, voz, tarjetas, claves, JSON, almacenamiento bloqueado y navegación sin conexión. Comprueba ancho y encabezado principal en vistas seleccionadas a 320, 390, 768, 1024 y 1350 px. |
| `pnpm check:cloud` | Dos contextos de Chrome y Google simulado: conexión, audio, restauración, conflicto, reintento, actividad en segundo plano y cierre de sesión. |
| Inspección adicional | Capturas móviles a 390 × 844 en ambos temas. Recuento de controles de equivalencia al mostrar la traducción del día 1. |

**Sin verificar:** Google y proveedores de IA reales, publicación en el dominio configurado, ejecución en GitHub Actions, instalación física, Firefox, Safari, Edge, lectores de pantalla, contraste completo y revisión docente de las 90 lecciones. Las pruebas de ancho no detectan por sí solas solapamientos ni certifican conformidad WCAG.

## Funcionalidad y experiencia de uso

- **Recorrido.** La portada destaca la siguiente práctica, ofrece dos duraciones y separa racha, horas y audios. En móvil la navegación queda al pie. La meta desplegable aporta un ejemplo bilingüe antes de empezar. El día 1 ofrece una referencia de voz de 45 s; los controles de 60 s se encuentran en el paso de expresión oral de los días 30, 60 y 90.
- **Qué significa avanzar.** `DayWorkspace.complete` permite marcar el paso sin terminar el temporizador ni aprobar ejercicios. Esto permite estudiar sin micrófono. Los minutos de `computeChallengeMetrics` son estimaciones y las marcas miden actividad declarada. Conviene conservar esa distinción al presentar estadísticas.
- **Repaso.** La tarjeta permite reintentar y comparar sin consumir IA. En la [captura de repaso](images/repaso.png), omitir dos signos da 96 %. La escala expresa similitud textual; conviene probar con estudiantes si interpretan una paráfrasis correcta como un error. El calendario de repaso usa intervalos fijos por lección.
- **Accesibilidad.** Hay enlace de salto, botones nativos, etiquetas de idioma y avisos de estado. Al mostrar la traducción de la primera lectura conté **138 botones de equivalencia** con `tabIndex >= 0`; en la primera tarjeta volteada, 16. [`useInteractiveAlignment`](../src/hooks/useInteractiveAlignment.tsx) genera un botón por segmento. Es útil al tocar, pero recorrerlos con Tab puede retrasar el acceso a los ejercicios. Reproduce el recuento en `/day/1` tras **Ver traducción** con `Array.from(document.querySelectorAll('button[title*="↔"]')).filter(b => b.tabIndex >= 0).length`.

## Arquitectura, rendimiento y datos

- **Separación.** Los tipos, reglas de calendario, ejercicios, adaptadores de proveedor y validaciones tienen módulos identificables. Las pruebas del curso recorren las semanas. Aun así, [`Settings.tsx`](../src/components/Settings.tsx) reúne en unas 900 líneas credenciales, modelos, Google, QR, importación y preferencias; `cloud.ts` mezcla el protocolo con estado y efectos de React. Un cambio de presentación puede afectar flujos de datos sensibles.
- **Carga.** La entrada del build midió 1.441 kB minificados (431 kB gzip) y el fragmento denominado `VoiceAnalysis` 716 kB (240 kB gzip). Son tamaños de archivos, no tiempos de carga ni atribuciones a un único componente. `curriculum.ts` importa las 13 semanas; `App.tsx` consulta todas las grabaciones con `toArray()`. La precarga incluye módulos diferidos. Falta medir consumo con un historial grande antes de decidir qué dividir.
- **Portabilidad.** La base v2 introduce `flashcardAttempts`, ausente de `exportProgressBackup()` y de la copia de Google. Una restauración conserva los intentos del dispositivo junto a las marcas restauradas. El cierre de sesión ordinario conserva la práctica. Esto importa especialmente en equipos compartidos.
- **Integridad.** La comprobación de revisión remota y la transacción local reducen sobrescrituras accidentales. Los audios descargados se verifican por tamaño. La huella local cubre metadatos de grabaciones, no sus bytes. La copia remota representa un único estado y puede dejar partes antiguas en Drive.
- **Privacidad.** El script público ejecuta acciones como su propietario. El secreto y las claves se guardan en el perfil; el QR contiene credenciales. La codificación de Sheets no proporciona cifrado de extremo a extremo. `Code.gs` todavía admite `keys` y `store` aunque el cliente actual no los utiliza. Antes de retirarlos hay que revisar la compatibilidad con instalaciones anteriores.

## Trabajo propuesto

Las siguientes prioridades son recomendaciones para discutir en [Issues](https://github.com/hebertdev/learn-english-in-90-days/issues), sin fechas comprometidas.

| Prioridad | Cambio propuesto | Cómo comprobar el resultado |
| --- | --- | --- |
| Alta | Extender los avisos de Ajustes a la resolución de conflictos y el borrado local. | En dos perfiles de prueba, distinguir marcas, intentos y voz antes de confirmar; verificar qué queda después de importar, restaurar y borrar. |
| Alta | Probar una implementación propia de Google y revisar operaciones de credenciales sin uso. | Seguir la [prueba de restauración](sincronizacion.md#verificar-la-copia) con datos ficticios, documentar permisos y compatibilidad, retirar la implementación de ensayo. |
| Alta | Acortar el recorrido por equivalencias y conservar la exploración por teclado. | Permitir saltar el conjunto, activar una pareja y salir con teclado. Comprobar foco visible, zoom al 200 %, lector de pantalla y ambos temas. |
| Media | Diseñar una copia portátil con audio y una vista de diferencias antes de reemplazar. | Restaurar en un perfil vacío y reproducir los audios. Mantener importación v1 y probar interrupciones, límites de espacio y archivos incompletos. |
| Media | Extraer secciones de Ajustes y separar decisiones de sincronización del hook. | Conservar el contrato de guardado, probar cancelación y conflicto sin red y repetir las dos pruebas de Chrome. |
| Media | Medir el arranque y la memoria con 90 días de ejemplo. | Comparar inicio en frío y reapertura sin conexión, con y sin grabaciones. Evaluar carga selectiva solo tras medir. |
| Continua | Ampliar navegadores, revisión pedagógica y pruebas de accesibilidad. | Registrar dispositivo y versión, día y ejercicio, comportamiento esperado y observado. Revisar equivalencias en contexto con personas bilingües. |

## Antes de abrir contribuciones públicas

El repositorio incluye licencia, guías, formularios, plantilla de PR y un flujo de comprobación. En GitHub queda confirmar visibilidad, habilitar Issues y Actions, comprobar el primer PR desde un fork, acordar revisiones de `master` y verificar un canal privado para seguridad y convivencia. Estas opciones dependen de la administración del repositorio. Antes de publicar una versión, seguir la [lista de verificación](../CONTRIBUTING.md#antes-de-publicar).
