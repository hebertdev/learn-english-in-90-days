import { useLayoutEffect, useRef } from 'react'
import { RefreshCw } from 'lucide-react'

export function SyncDialog({ status }: { status: string }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="sync-dialog"
      aria-labelledby="sync-title"
      aria-describedby="sync-step sync-hint"
      onCancel={(event) => event.preventDefault()}
    >
      <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-selected text-accent">
        <RefreshCw className="animate-spin" size={26} aria-hidden="true" />
      </div>
      <h2 id="sync-title" className="font-brand text-xl font-bold">
        Sincronizando tus datos
      </h2>
      <p id="sync-step" role="status" className="mt-2 font-medium text-accent">
        {status}
      </p>
      <p id="sync-hint" className="mt-3 text-sm text-muted">
        Mantén esta página abierta. Podrás continuar cuando termine la sincronización.
      </p>
    </dialog>
  )
}
