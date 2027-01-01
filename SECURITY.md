# Seguridad y privacidad

Si encuentras una exposición de datos, un acceso inesperado a una copia o un problema con credenciales, **evita abrir una incidencia o un PR público con los detalles**.

1. En la pestaña [Security del repositorio](https://github.com/hebertdev/learn-english-in-90-days/security), usa **Report a vulnerability** si está disponible. Como alternativa, escribe en privado al [contacto público del autor](https://hebertdev.com) con el asunto «DevEnglish 90 · Seguridad». Solicita un canal apropiado antes de enviar material sensible.
2. Indica revisión o fecha, navegador, componente, impacto y pasos mínimos con datos ficticios. Si afecta a Google, aclara si el script se desplegó recientemente. Limita las pruebas a tus perfiles y recursos de ensayo.
3. Omite claves, secretos, URL de implementación, enlaces `#sync=`, QR, identificadores de archivos, registros de red completos, copias y grabaciones. Una captura recortada debe ocultar también la barra de direcciones y las cuentas.

No hay un plazo de respuesta ni una política de soporte de versiones anteriores anunciados. Indica si puedes reproducirlo en `master`.

## Si ya se compartió un secreto

- **Proveedor de IA:** revoca la clave en el proveedor, revisa consumo y sustituye la clave en cada navegador de confianza. Cerrar sesión en la app no revoca la clave remota.
- **Google o QR:** si hay riesgo inmediato, retira la implementación. Sustituye `SYNC_SECRET` en las propiedades del proyecto y actualiza los dispositivos autorizados. Revisa permisos de la hoja, carpeta y proyecto. Conserva `SHEET_ID` y `FOLDER_ID` para acceder a la copia existente. Sigue la [guía de recuperación](docs/sincronizacion.md#problemas-frecuentes).
- **Repositorio o incidencia:** invalida primero la credencial y avisa en privado de dónde apareció. Editar el texto o borrar un archivo puede dejar copias en el historial.

## Límites del diseño

El cliente lee configuraciones del perfil y envía solicitudes directamente a los servicios elegidos. Usa un origen HTTPS de confianza, un perfil personal y proyectos de Apps Script separados por persona. El QR contiene la conexión completa. No compartas la hoja ni la carpeta para vincular dispositivos. La [arquitectura](docs/arquitectura.md) detalla qué sale del navegador y qué queda en él.
