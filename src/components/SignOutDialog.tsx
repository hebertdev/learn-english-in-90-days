import { useLayoutEffect, useRef, useState } from 'react'
import { LogOut, ShieldCheck } from 'lucide-react'
import { signOut } from '../services/signOut'

export function SignOutDialog({
  syncing,
  synced,
  close,
  done,
}: {
  syncing: boolean
  synced: boolean
  close: () => void
  done: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  const [reset, setReset] = useState(false)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  const confirm = async () => {
    if (busy || syncing) return
    setBusy(true)
    setError(false)
    try {
      await signOut(reset)
      if (!reset) done()
    } catch {
      setError(true)
      setBusy(false)
    }
  }

  return (
    <dialog
      ref={ref}
      className="sign-out"
      aria-labelledby="sign-out-title"
      aria-describedby="sign-out-info"
      onCancel={(event) => {
        event.preventDefault()
        if (!busy) close()
      }}
    >
      <div className="mx-auto grid size-13 place-items-center rounded-2xl bg-danger/10 text-danger">
        <LogOut size={24} aria-hidden="true" />
      </div>
      <h2 id="sign-out-title" className="mt-4 text-center font-brand text-xl font-bold">
        ¿Cerrar sesión?
      </h2>
      <div id="sign-out-info" className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
        <p>
          Se borrarán las claves de IA y la conexión con Google de este navegador. La sincronización se
          desactivará.
        </p>
        <div className="flex items-start gap-2 rounded-xl bg-raised p-3">
          <ShieldCheck className="shrink-0 text-accent" size={20} aria-hidden="true" />
          <p>
            Se conservarán las copias en Google y las conexiones de otros dispositivos. Tus claves seguirán
            vigentes en sus proveedores.
          </p>
        </div>
        <label className="flex cursor-pointer items-start gap-3 font-semibold text-ink">
          <input
            className="mt-1 size-4 shrink-0 accent-danger"
            type="checkbox"
            checked={reset}
            disabled={busy}
            onChange={(e) => setReset(e.target.checked)}
            aria-describedby="reset-note"
          />
          Eliminar también mi progreso de este navegador
        </label>
        <p
          id="reset-note"
          aria-live="polite"
          className={reset ? 'rounded-xl bg-danger/10 p-3 text-danger' : 'pl-7'}
        >
          {reset ? (
            <>
              <strong>
                {synced ? 'Esta acción no se puede deshacer.' : 'No se ha confirmado una copia actualizada.'}
              </strong>{' '}
              Se borrarán las lecciones completadas, respuestas, repasos, audios, evaluaciones y ajustes
              locales en todas las pestañas. El plan empezará desde cero. Perderás los cambios sin
              sincronizar.
            </>
          ) : (
            'Tu progreso y tus audios seguirán visibles para quien use este perfil.'
          )}
        </p>
      </div>
      {(busy || syncing) && (
        <p role="status" className="mt-3 text-sm text-accent">
          {busy ? 'Cerrando sesión…' : 'Espera a que termine la sincronización.'}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-danger">
          No se pudo completar el cierre. Revisa los permisos de almacenamiento y vuelve a intentarlo.
        </p>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <button className="quiet flex-1" disabled={busy} onClick={close}>
          Cancelar
        </button>
        <button className="action grow" disabled={busy || syncing} onClick={confirm}>
          {reset ? 'Cerrar sesión y borrar' : 'Cerrar sesión'}
        </button>
      </div>
    </dialog>
  )
}
