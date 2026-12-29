// Aplicar el tema antes del primer pintado, incluso mientras se descarga React.
try {
  if (localStorage.getItem('tinkuTheme') === 'dark') document.documentElement.dataset.theme = 'dark'
} catch {
  // El documento ya incluye el tema claro si el navegador bloquea el almacenamiento.
}
