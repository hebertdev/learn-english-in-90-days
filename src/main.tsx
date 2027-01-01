import { Component, StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { BookOpen, RefreshCw, ShieldCheck } from 'lucide-react'
import App from './App'
import { consumePairingHash } from './services/cloudConfig'

class Recovery extends Component<{ children: ReactNode }> {
  state = { failed: false, storage: false }
  static getDerivedStateFromError(error: unknown) {
    const storage =
      error instanceof Error &&
      [
        'SecurityError',
        'QuotaExceededError',
        'DatabaseClosedError',
        'MissingAPIError',
        'OpenFailedError',
      ].includes(error.name)
    return { failed: true, storage }
  }
  render() {
    return this.state.failed ? (
      <main className="recovery">
        <section className="panel" aria-labelledby="recovery-title">
          <div className="brand">
            <img src="/favicon.svg" alt="" width="32" height="32" />
            DevEnglish <b>90</b>
          </div>
          <div className="recovery-icon">
            <BookOpen aria-hidden="true" size={31} />
          </div>
          <div role="alert">
            <h1 id="recovery-title">No se pudo abrir tu plan</h1>
            <p>
              {this.state.storage
                ? 'Comprueba que el navegador permita guardar datos de este sitio y que tengas espacio libre.'
                : 'Algo falló al cargar la aplicación. Comprueba tu conexión y vuelve a intentarlo.'}
            </p>
          </div>
          <button className="action" onClick={() => location.reload()}>
            <RefreshCw size={16} aria-hidden="true" />
            Volver a intentar
          </button>
          {location.pathname !== '/' && (
            <a className="quiet" href="/">
              Volver a Mi plan
            </a>
          )}
          <p className="recovery-note">
            <ShieldCheck aria-hidden="true" size={19} />
            Evita borrar los datos del sitio si no tienes una copia de tu progreso.
          </p>
        </section>
      </main>
    ) : (
      this.props.children
    )
  }
}
const fonts = document.querySelector<HTMLLinkElement>('link[href^="https://fonts.googleapis.com/css"]')
if (fonts) fonts.media = 'all'
function notify(text: string) {
  const alert = document.getElementById('notice')!
  alert.textContent = text
  alert.hidden = false
  const dismiss = document.createElement('button')
  dismiss.textContent = 'Cerrar'
  dismiss.className = 'quiet'
  dismiss.onclick = () => {
    alert.hidden = true
  }
  alert.append(dismiss)
}
window.addEventListener('unhandledrejection', () =>
  notify(
    'No se pudo completar la operación. Revisa la conexión y el espacio del navegador antes de volver a intentarlo.',
  ),
)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker
      .register('/sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        const checkForUpdate = () => {
          if (document.visibilityState === 'visible' && navigator.onLine) {
            // Si falla la comprobación, el navegador puede intentarlo de nuevo más adelante.
            void reg.update().catch(() => undefined)
          }
        }
        document.addEventListener('visibilitychange', checkForUpdate)
        window.addEventListener('online', checkForUpdate)
      })
      .catch(() => notify('No se pudo preparar el modo sin conexión. Vuelve a abrir la app con internet.'))
  })
}
const paired = consumePairingHash()
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Recovery>
      <BrowserRouter>
        <App paired={paired} />
      </BrowserRouter>
    </Recovery>
  </StrictMode>,
)
