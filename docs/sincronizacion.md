# Sincronizar DevEnglish 90 con Google Apps Script, Sheets y Drive

[Primera conexión](#primera-conexión) · [Verificar la copia](#verificar-la-copia) · [Conflictos](#qué-ocurre-cuando-hay-cambios) · [Problemas frecuentes](#problemas-frecuentes) · [Cerrar sesión](#cerrar-sesión-en-este-navegador)

Puedes usar la app sin Google. Para cambiar de ordenador sin llevar audios, en **Ajustes → Exportar** descarga el JSON y en el otro navegador elige **Importar**. Los registros del archivo reemplazan los que tienen el mismo identificador; los demás y las grabaciones se conservan. El importador comprueba el formato de versión 1 y rechaza duplicados y archivos de más de 20 MB.

Para llevar también tu voz, usa una **cuenta de Google propia**, internet y una instalación de confianza en HTTPS o localhost. Tu cuenta debe permitir publicar una aplicación web de Apps Script para «Cualquier persona». Si tu organización lo impide, usa el modo local. Antes de empezar, exporta el JSON de cada dispositivo y evita editar mientras sincronizas.

## Qué se copia

| Destino                | Contenido                                                                                                                                                                                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sheets                 | Días, pasos, respuestas, gramática, revisiones de tarjetas, conversaciones y evaluaciones guardadas, errores, ajustes de fecha, tema, modelos, voz y velocidad. Incluye el índice y los análisis de grabaciones, además de resúmenes en «Progreso» y «DevEnglish IA». |
| Drive | Fragmentos de las grabaciones guardadas de repetición, monólogos y controles de voz. |
| Solo en el dispositivo | Intentos de tarjetas: traducción escrita, audio y análisis. Persisten al recargar y quedan fuera del JSON y de Google. La marca de repaso sí viaja. |
| Solo en el dispositivo | Claves de proveedores, URL y secreto de conexión, preferencia automática, activación del respaldo de IA de pago y borradores pendientes. El secreto viaja al script para autorizar cada solicitud.                                                                    |

La pestaña `DevEnglish` guarda la copia que lee la app. No edites sus celdas ni renombres archivos de Drive. La codificación de los datos no los cifra. Mantén privados la hoja, la carpeta y el proyecto de Apps Script.

## Primera conexión

Usa un proyecto por persona. No necesitas crear una hoja a mano, instalar complementos ni configurar OAuth en Vite. El navegador solo acepta una URL con la forma `https://script.google.com/macros/s/ID_DE_IMPLEMENTACION/exec`. El secreto va en la app y en las propiedades del script, nunca en `.env`, el repositorio ni una celda.

1. Abre **Ajustes → Google Drive → Generar secreto → Copiar secreto**. Conserva la pestaña y guarda el secreto en un gestor de contraseñas. El botón para copiar código sustituye el contenido del portapapeles.
2. Crea un proyecto en [Apps Script](https://script.google.com/home/projects/create). Revisa [Code.gs](../google/Code.gs), sustituye el código de ejemplo por su contenido y guarda. Puedes usar **Copiar código Code.gs** en la guía de la app.

   ![Editor y botón de guardado de Apps Script](images/01-apps-script-editor.png)

3. En **Configuración del proyecto** (engranaje) busca **Propiedades de la secuencia de comandos**. Añade `SYNC_SECRET`, vuelve a copiar el secreto de la app y pégalo como valor. Guarda las propiedades.
4. En el editor elige `preparar` y pulsa **Ejecutar**. Comprueba la cuenta y revisa los permisos para Drive y Hojas de cálculo. Si Google avisa que la aplicación no está verificada, comprueba que el proyecto sea tuyo y que entiendas el código y los permisos. Si tienes dudas, cancela. Al terminar, el registro muestra la hoja y la carpeta creadas automáticamente.

   ![Solicitud de autorización](images/02-autorizacion.png)

   ![Registro de ejecución con los destinos de la copia](images/05-registro-ejecucion.png)

5. Selecciona **Implementar → Nueva implementación → Aplicación web**. Elige **Ejecutar como: Yo** y **Acceso: Cualquier persona**. Esto publica un punto de acceso que actúa con tus permisos. El secreto permite leer y cambiar la copia. No compartas el enlace de vinculación, QR ni capturas con valores visibles.
6. Copia la dirección que acaba en `/exec`. Pégala en la app junto con el secreto y pulsa **Guardar conexión**. La app comprueba el acceso con Google antes de guardar la conexión en este navegador. Si la verificación falla, se conserva la configuración anterior. Con el script actualizado también se comprueba el acceso a la carpeta de Drive. La verificación no sube tu progreso. Pulsa **Sincronizar ahora** para actualizar la copia. Espera **Sincronizado** o la recarga tras una restauración.
7. Al abrir o recargar la app con Google configurado, verás **Sincronizando tus datos** mientras se comprueba la copia. Si la sincronización automática está desactivada, al abrir solo se consulta y descarga el progreso disponible. Para subir tus cambios pulsa **Sincronizar ahora**.
8. Activa **Sincronización automática** en cada dispositivo. La app comprueba la copia al activar la opción y después **cada 2 minutos mientras esté abierta**. La escritura se guarda localmente sin esperar al siguiente intervalo. Si el navegador suspende la pestaña, la comprobación puede retrasarse. La app cerrada no sincroniza.

Para pasar al teléfono sin esperar, pulsa el icono de **flechas circulares** junto a la nube y espera a que aparezca **Sincronizado**. La nube abre los ajustes y las flechas sincronizan de inmediato.

![Estado de la copia y botón para sincronizar ahora](images/sincronizar-ahora.png)

Al abrir la app o sincronizar manualmente, [el panel de progreso](images/sincronizacion.png) muestra la operación en curso. Las comprobaciones periódicas solo actualizan el indicador de la barra.

**Si ya tienes un script:** para recibir las validaciones nuevas, actualiza el código del mismo proyecto, guarda y publica una nueva versión desde **Gestionar implementaciones → Editar**. Conserva las propiedades `SHEET_ID`, `FOLDER_ID` y `SYNC_SECRET` para seguir usando la misma copia.

## Verificar la copia

Prueba primero con un perfil y una cuenta de ensayo sin información personal. En el día 1 marca un paso, guarda una grabación de **Escucha y repite** y sincroniza. Abre desde el registro de `preparar` la hoja **DevEnglish 90** y la carpeta **DevEnglish 90 - audios privados**. `preparar` crea los destinos si faltan sus identificadores; **Guardar conexión** por sí solo no genera los informes.

| Después de una escritura correcta | Qué comprobar |
| --- | --- |
| `DevEnglish` | A1 contiene la revisión, B1 el número de partes y C1 la fecha. Desde A2 hay texto codificado. Es la fuente de restauración. |
| `Progreso` | Una fila por día guardado con modalidad, pasos, finalización, actualización y cantidad de audios. Verifica el día 1. |
| `DevEnglish IA` | Puede haber solo encabezados. Resume notas de respuestas que todavía coinciden con el texto evaluado y recuentos de errores. |
| Carpeta de Drive | Las partes de audio tienen nombres como `day-1-shadow-0-<fecha>-0`. Reproduce la grabación desde la app. |

Los dos informes se regeneran al escribir. Editarlos no modifica el plan. Si falta un informe después de un fallo, comprueba la revisión y la restauración antes de repetir la operación: el script guarda la copia principal antes de generar los informes.

## Ejemplo: continuar en el teléfono

Sincroniza primero el ordenador. En Google Drive dentro de la app despliega **Vincular otro dispositivo**. Escanea el QR con el teléfono o abre el enlace en privado. Verifica la dirección del script antes de confirmar. Se elimina el fragmento `#sync=` de la barra y se inicia una sincronización. En un teléfono vacío la app descarga la copia antes de mostrar el plan. Si la dirección contiene `localhost` o `127.0.0.1`, el teléfono apunta a sí mismo: abre una instalación HTTPS accesible e introduce manualmente la misma URL de Apps Script y el secreto. Las claves del tutor se configuran aparte.

Antes de retirar el equipo original, verifica que aparezca el mismo paso y escucha la grabación en **Mi voz** desde el segundo perfil. Si la prueba falla, conserva ambos perfiles y revisa los [problemas frecuentes](#problemas-frecuentes).

## Qué ocurre cuando hay cambios

- **Google vacío:** la primera sincronización manual sube la copia local. Si una copia conocida desaparece, la app pide una decisión antes de volver a subirla.
- **Solo cambió un lado:** se usa la versión que cambió. La descarga comprueba los datos y tamaños de audio antes de sustituir el contenido local en una transacción. Si estás en una lección o tienes un diálogo abierto y se detecta una copia nueva en segundo plano, se aplaza la descarga. Pulsa **Sincronizar ahora** cuando puedas pausar la práctica. Una restauración manual recarga la página.
- **Ambos cambiaron:** se detiene la sincronización. También puede pasar al conectar un segundo equipo que ya tiene preferencias o actividad. Exporta ambos JSON y revisa dónde están las grabaciones importantes. En **Resolver diferencias entre dispositivos**, **Conservar este dispositivo** reemplaza Google y **Conservar Google** reemplaza los datos locales, incluidas las grabaciones. No hay fusión ni historial recuperable desde la app.
- **Interrupción:** sigue practicando localmente. Al recuperar internet pulsa **Sincronizar ahora** o espera la comprobación automática. Si la escritura terminó pero se perdió la confirmación, puede aparecer un conflicto. No fuerces una sustitución hasta revisar ambas copias.
- **Duplicados:** la revisión de Sheets evita escribir sobre otra versión que cambió durante la operación. Los fragmentos se identifican por grabación, fecha de creación e índice. El script actualizado reutiliza un fragmento idéntico y rechaza contenido distinto con el mismo nombre. Los archivos antiguos o de subidas interrumpidas permanecen en Drive. No hay limpieza automática.

## Problemas frecuentes

| Síntoma                                   | Acción                                                                                                                                                                                                                                        |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No aparece `preparar`                     | Guarda el código completo en Apps Script y vuelve al editor.                                                                                                                                                                                  |
| Acceso rechazado                          | Comprueba `SYNC_SECRET` (mínimo 32 caracteres), permisos, ejecución de `preparar`, acceso público y URL `/exec` de la versión publicada.                                                                                                      |
| Google tarda o no responde                | Revisa internet y cuotas de Apps Script y Drive. Cada petición tiene un tiempo de espera de 45 s. Reintenta desde una sola pestaña.                                                                                                           |
| Falta audio o la descarga está incompleta | Revisa la papelera de Drive y el espacio del dispositivo. Recupera el archivo original antes de reintentar.                                                                                                                                   |
| Se supera el límite                       | El progreso e índice deben caber en 4 MB; cada audio admite hasta 100 MB y se transfiere en partes de 2,7 MB. Exporta el JSON y conserva el dispositivo original antes de reducir datos.                                                      |
| Conexión comprometida                     | Genera un secreto nuevo, sustituye `SYNC_SECRET` en Apps Script y actualiza todos los dispositivos. Cambiar credenciales desactiva la copia automática y borra la referencia de sincronización local. Si hay dudas, retira la implementación. |

**Desconectar** elimina la configuración de este navegador. No elimina las copias de Google ni revoca otros dispositivos. Para dejar de usar el servicio, desconecta los equipos, retira la implementación y decide si necesitas conservar la hoja y la carpeta.

## Cerrar sesión en este navegador

Cuando tengas Google conectado o alguna clave de IA guardada, pulsa el icono de salida junto al tema y confirma **Cerrar sesión**. Si quieres llevar tus cambios a otro dispositivo, sincroniza primero. Se eliminan las claves de IA guardadas, la preferencia de respaldo de pago, la URL y el secreto de Google, la referencia de la última copia y la sincronización automática para este sitio y perfil. Para reconectar, vuelve a introducir las claves y vincula Google.

Por defecto, **el progreso y los audios siguen accesibles en el perfil del navegador**. Para dejar el plan listo para otra persona, comprueba primero que tu progreso esté actualizado en el otro dispositivo. Marca **Eliminar también mi progreso de este navegador** y confirma **Cerrar sesión y borrar**. Las pestañas abiertas volverán al inicio y se eliminarán los avances, borradores, respuestas, repasos, audios, evaluaciones y preferencias locales. Los cambios sin sincronizar se perderán. Esta acción no cierra tu cuenta de Google, no revoca claves en sus proveedores ni elimina archivos de Drive o Sheets.

[Volver al proyecto](../README.md)
